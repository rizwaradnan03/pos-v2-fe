import OneClickButton from "@/components/button/one-click-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { UseHomeRoomTeacherClass } from "@/hooks/api/use-home-room-teacher-class"
import { User } from "lucide-react"
import { useEffect, useState } from "react"

export const AdminManageHomeRoomTeacherClass = ({ classId }: { classId: string }) => {
    const { manage, changeValue, isLoading: isLoadingHomeRoomTeacherClass, fetchFindManyForManagePurposeByClassId, manageData } = UseHomeRoomTeacherClass()
    const [isOpen, setIsOpen] = useState<boolean>(false)

    useEffect(() => {
        if (classId && isOpen == true) {
            fetchFindManyForManagePurposeByClassId({ classId: classId })
        }
    }, [classId, isOpen])

    const onSubmit = async (e: React.FormEvent) => {
        await manageData(e, {classId: classId})
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger>
                <Button variant={'outline'} size={'sm'}>
                    <User className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Wali Kelas</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Tentukan Wali Kelas</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    Tentukan wali kelas untuk kelas
                </DialogDescription>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    {manage.map((m, index) => (
                        <div key={index} className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-muted transition-colors">
                            <div className="flex items-center gap-3">
                            <Checkbox checked={m.isUse} onCheckedChange={(e) => changeValue({index: index, value: e as boolean, key: 'isUse'})} className="data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                            <Label className="text-sm font-medium cursor-pointer">
                                {m.name}
                            </Label>
                            </div>
                        </div>
                    ))}
                    <OneClickButton submitted={isLoadingHomeRoomTeacherClass} style="bg-custom-green hover:bg-custom-hovergreen">
                        Submit
                    </OneClickButton>
                </form>
            </DialogContent>
        </Dialog>
    )
}
