import { FetchFindManyCbtAssignPackageForManagePurpose, ManageCbtAssignPackage } from "@/api/cbt-assign-package"
import OneClickButton from "@/components/button/one-click-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { manageCbtAssignPackage } from "@/interfaces/dto/cbt-assign-package.dto"
import { WebRefresh } from "@/lib/web"
import { SquareChartGantt } from "lucide-react"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const AdminManageCbtAssignPackage = ({ cbtBatchId }: { cbtBatchId: string}) => {
    const [assignPackage, setAssignPackagee] = useState<manageCbtAssignPackage[]>([])
    const [submitted, setSubmitted] = useState<boolean>(false)

    const fetchData = async () => {
        try {
            const fetch = await FetchFindManyCbtAssignPackageForManagePurpose({ cbtBatchId })

            setAssignPackagee(fetch.data)
        } catch (error: any) {
            toast.error(error)
        }
    }

    useEffect(() => {
        if (cbtBatchId) {
            fetchData()
        }
    }, [cbtBatchId])

    const onSubmit = async (e: React.FormEvent) => {
        setSubmitted(true)
        e.preventDefault()

        try {
            await ManageCbtAssignPackage({cbtBatchId: cbtBatchId as string, data: assignPackage})
            toast.success("Berhasil assign paket ke batch!")

            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setSubmitted(false)
        }
    }

    const handleCheckedChange = (index: number, value: boolean) => {
        setAssignPackagee((prev) => prev.map((prevVal, indexPrev) => {
            if (indexPrev == index) {
                return { ...prevVal, isUse: value }
            }

            return prevVal
        }))
    }

    return (
        <Dialog>
            <DialogTrigger>
                <Button size={'sm'}>
                    <SquareChartGantt />
                    Manajemen
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Tentukan paket untuk batch</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    Tentukan paket untuk kebutuhan batch
                </DialogDescription>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    {assignPackage.map((assignPkg, index) => (
                        <div key={index} className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-muted transition-colors">
                            <div className="flex items-center gap-3">
                            <Checkbox checked={assignPkg.isUse} onCheckedChange={(e) => handleCheckedChange(index, e as boolean)} className="data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                            <Label className="text-sm font-medium cursor-pointer">
                                ({assignPkg.level}) {assignPkg.course} - {assignPkg.name}
                            </Label>
                            </div>
                        </div>
                    ))}
                    <OneClickButton submitted={submitted} style="bg-custom-green hover:bg-custom-hovergreen">
                        Submit
                    </OneClickButton>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AdminManageCbtAssignPackage
