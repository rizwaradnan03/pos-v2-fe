import { CreateCbt } from "@/api/cbt"
import OneClickButton from "@/components/button/one-click-button"
import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { createCbtDto } from "@/interfaces/dto/cbt.dto"
import { WebRefresh } from "@/lib/web"
import { Plus } from "lucide-react"
import { useState } from "react"
import toast from "react-hot-toast"

const AdminCbtCreate = ({companySetupId}: {companySetupId: string}) => {
    const [cbt, setCbt] = useState<createCbtDto>({
        name: "",
        companySetupId: companySetupId  
    })
    const [submitted, setSubmitted] = useState<boolean>(false)

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            setSubmitted(true)
            await CreateCbt({ data: cbt })

            toast.success("Berhasil membuat cbt!")

            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setSubmitted(false)
        }
    }

    return (
        <Dialog>
            <DialogTrigger>
                <Button size={'sm'}>
                    <Plus />
                    Buat
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Buat Jadwal CBT Baru</DialogTitle>
                </DialogHeader>
                <CardDescription>
                    Tambahkan jadwal cbt untuk kebutuhkan ujian
                </CardDescription>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <div>
                        <label htmlFor="title" className="font-medium">
                            Nama <RequiredStarMark />
                        </label>
                        <Input
                            id="title"
                            type="text"
                            placeholder="CBT1-2025"
                            value={cbt.name}
                            onChange={(e) => setCbt({ ...cbt, name: e.target.value })}
                        />
                    </div>

                    <OneClickButton submitted={submitted} style="bg-custom-green hover:bg-custom-hovergreen">Submit</OneClickButton>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AdminCbtCreate
