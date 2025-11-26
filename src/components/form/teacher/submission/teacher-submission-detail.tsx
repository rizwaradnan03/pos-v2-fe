import { FetchFindManySubmissionStudentSignBySubmissionId } from "@/api/submission-student-sign"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { UseFetch } from "@/hooks/use-fetch"
import { ISSubmissionStudentSign } from "@/interfaces/api/submission-student-sign-api-interface"
import { useState } from "react"

const TeacherSubmissionDetail = ({ submissionId }: { submissionId: string }) => {
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const {data: dataSubmissionStudentSign} = UseFetch<ISSubmissionStudentSign[]>({
        key: "teacherSubmissionStudentSign",
        dependencies: [submissionId, isDialogOpen], apiFunction: async () => {
            return FetchFindManySubmissionStudentSignBySubmissionId({submissionId: submissionId})
        }
    })

    return (
        <div>
            <Dialog onOpenChange={(open) => setIsDialogOpen(open)} open={isDialogOpen}>
                <DialogTrigger><Button>Detail</Button></DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Detail Tugas</DialogTitle>
                        <DialogDescription></DialogDescription>
                    </DialogHeader>
                    <div>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dataSubmissionStudentSign?.map((submissionStudentSign, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{++index}</TableCell>
                                        <TableCell>{submissionStudentSign.Student?.PersonalInformation?.name}</TableCell>
                                        <TableCell>{submissionStudentSign.isDone}</TableCell>
                                        {/* <TableCell>{submissionStudentSign.SubmissionAnswerModule ? (
                                            <Button onClick={() => setSelectedSubmissionAnswer(submissionStudentSign)}></Button>
                                        ) : null}</TableCell> */}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <DialogFooter>
                        <Button className="bg-gray-700" onClick={() => setIsDialogOpen(false)}>Kembali</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default TeacherSubmissionDetail