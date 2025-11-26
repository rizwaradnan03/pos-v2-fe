import { FetchFindManyClassStudentIsActiveAndForManagePurpose, ManageClassStudent } from "@/api/class-student"
import OneClickButton from "@/components/button/one-click-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { manageClassStudentDto } from "@/interfaces/dto/class-student.dto"
import { WebRefresh } from "@/lib/web"
import { User } from "lucide-react"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const AdminManageClassStudent = ({ classId }: { classId: string }) => {
    const [modified, setModified] = useState<manageClassStudentDto[]>([])
    const [dialogOpen, setDialogOpen] = useState<boolean>(false)
    const [submitted, setSubmitted] = useState<boolean>(false)

    const [search, setSearch] = useState<string | undefined>(undefined)

    const fetchData = async () => {
        try {
            const fetch = await FetchFindManyClassStudentIsActiveAndForManagePurpose({ classId: classId as string })
            setModified(fetch.data)
        } catch (error: any) {
            toast.error(error)
        }
    }

    useEffect(() => {
        if (dialogOpen && classId) {
            fetchData()
        }
    }, [dialogOpen, classId])

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            setSubmitted(true)

            await ManageClassStudent({ classId: classId, data: modified })

            toast.success("Berhasil membuat perubahan!")
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setSubmitted(false)
        }
    }

    const handleCheckedChange = (index: number, value: boolean) => {
        setModified((prev) => prev.map((prevVal, indexPrev) => {
            if (index == indexPrev) {
                return { ...prevVal, isUse: value }
            }

            return prevVal
        }))
    }

    return (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger>
                <Button variant={'outline'} size={'sm'} onClick={() => { }}>
                    <User className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Murid</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[445px]">
                <DialogHeader>
                    <DialogTitle>Manajemen Murid</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    Manajemen murid untuk kelas
                </DialogDescription>

                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <div>
                        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari murid..." />
                    </div>
                    <div className="flex flex-col gap-4">
                        <Label>Murid</Label>
                        {search ? (
                            modified.filter((student) => student.name.toLowerCase().includes(search.toLowerCase())).map((student, index) => (
                                <div key={index} className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-muted transition-colors">
                                    <div className="flex items-center gap-3">
                                        <Checkbox checked={student.isUse} onCheckedChange={(e) => handleCheckedChange(index, e as boolean)} className="data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                                        <Label className="text-sm font-medium cursor-pointer">
                                            {student.name} ({student.username})
                                        </Label>
                                    </div>
                                </div>
                            ))
                        ) : (
                            modified.map((student, index) => (
                                <div key={index} className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-muted transition-colors">
                                    <div className="flex items-center gap-3">
                                        <Checkbox checked={student.isUse} onCheckedChange={(e) => handleCheckedChange(index, e as boolean)} className="data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                                        <Label className="text-sm font-medium cursor-pointer">
                                            {student.name} ({student.username})
                                        </Label>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    <OneClickButton submitted={submitted} style="bg-custom-green hover:bg-custom-hovergreen">
                        Submit
                    </OneClickButton>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AdminManageClassStudent
