import { CreateCbtBatch } from "@/api/cbt-batch"
import OneClickButton from "@/components/button/one-click-button"
import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { createCbtBatchDto } from "@/interfaces/dto/cbt-batch.dto"
import { dateStringDate } from "@/lib/date"
import { WebRefresh } from "@/lib/web"
import { Plus } from "lucide-react"
import { useState } from "react"
import toast from "react-hot-toast"

const AdminCbtBatchCreate = ({ cbtId }: { cbtId: string }) => {
    const [cbtBatch, setCbtBatch] = useState<createCbtBatchDto>({
        name: "",
        cbtId: cbtId,
        startedAt: dateStringDate(),
        endedAt: dateStringDate()
    })
    const [submitted, setSubmitted] = useState<boolean>(false)

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            setSubmitted(true)
            await CreateCbtBatch({ data: cbtBatch })

            toast.success("Berhasil membuat batch!")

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
                    <DialogTitle>Buat Batch Baru</DialogTitle>
                </DialogHeader>
                <CardDescription>
                    Tambahkan jadwal batch untuk kebutuhkan ujian
                </CardDescription>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <div>
                        <label htmlFor="title" className="font-medium">
                            Nama <RequiredStarMark />
                        </label>
                        <Input
                            id="title"
                            type="text"
                            placeholder="BATCH 1"
                            value={cbtBatch.name}
                            onChange={(e) => setCbtBatch({ ...cbtBatch, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="startedAt" className="font-medium">
                            Mulai <RequiredStarMark />
                        </label>
                        <Input
                            id="startedAt"
                            type="datetime-local"
                            value={dateStringDate({ date: cbtBatch.startedAt })}
                            onChange={(e) => setCbtBatch({ ...cbtBatch, startedAt: e.target.value })}
                        />
                    </div>

                    <div>
                        <label htmlFor="endedAt" className="font-medium">
                            Selesai <RequiredStarMark />
                        </label>
                        <Input
                            id="endedAt"
                            type="datetime-local"
                            value={dateStringDate({ date: cbtBatch.endedAt })}
                            onChange={(e) => setCbtBatch({ ...cbtBatch, endedAt: e.target.value })}
                        />
                    </div>

                    <OneClickButton submitted={submitted} style="bg-custom-green hover:bg-custom-hovergreen">Submit</OneClickButton>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AdminCbtBatchCreate
