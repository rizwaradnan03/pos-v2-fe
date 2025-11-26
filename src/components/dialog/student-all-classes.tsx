import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog"
import { Button } from "../ui/button";
import { Eye, Pen } from "lucide-react";
import { UseUser } from "@/hooks/api/use-user";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export const StudentAllClasses = ({ id }: { id: string }) => {
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

    const { data: dataStudent, fetchFindOneById } = UseUser()

    useEffect(() => {
        if (id) {
            fetchFindOneById({ id: id })
        }
    }, [id])

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger>
                <Button variant={"outline"} size={"sm"}>
                    <Eye className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Detail</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Detail Murid</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-5">
                    <div className="grid grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                            <Label>Nis</Label>
                            <Input value={dataStudent?.PersonalInformation?.nis} disabled />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Memiliki Data Pribadi?</Label>
                            <Input value={dataStudent?.PersonalInformation ? "Sudah Memiliki" : "Belum Memiliki"} disabled />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Nama Murid</Label>
                            <Input value={dataStudent?.PersonalInformation?.name} disabled />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Nama Orang Tua</Label>
                            <Input value={dataStudent?.PersonalInformation?.parentName} disabled />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Jenis Kelamin</Label>
                            <Input value={dataStudent?.PersonalInformation?.gender == "L" ? "Laki-Laki" : "Perempuan"} disabled />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label>Alamat</Label>
                            <Textarea readOnly>{dataStudent?.PersonalInformation?.address}</Textarea>
                        </div>
                    </div>
                    <hr />
                    <div>
                        {dataStudent?.ClassStudent?.map((cs, indexOfCs) => (
                            <Card key={indexOfCs} className="mb-4 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-lg font-semibold">{cs.Class?.name}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="font-medium">Tingkatan</span>
                                        <span>{cs.Class?.ClassLevel.title ?? "-"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-medium">Tahun Ajaran</span>
                                        <span>{cs.Class?.AcademicYear.title ?? "-"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-medium">Status</span>
                                        <span
                                            className={
                                                cs.status === "PASSED"
                                                    ? "text-green-600 font-semibold"
                                                    : cs.status === "ONGOING"
                                                        ? "text-blue-600 font-semibold"
                                                        : "text-red-600 font-semibold"
                                            }
                                        >
                                            {cs.status === "PASSED"
                                                ? "Lulus"
                                                : cs.status === "ONGOING"
                                                    ? "Sedang Berlangsung"
                                                    : "Tidak Lulus"}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                </div>
            </DialogContent>
        </Dialog>
    )
}
