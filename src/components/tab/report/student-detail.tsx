import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { UseCourse } from "@/hooks/context/use-course"
import { IReport } from "@/interfaces/api/report-api-interface"
import { Search } from "lucide-react"
import { useState } from "react"

const ReportStudentDetail = ({ data }: { data: IReport['students'] }) => {
    const [searchTerm, setSearchTerm] = useState<string>("")

    const {selectedCourse} = UseCourse()

    const filteredData = data.filter((student) => {
        const matchesSearch = student.username.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesSearch
    })

    return (
        <>
            <div className="grid gap-4 md:grid-cols-1">
                <div className="space-y-2">
                    <Label htmlFor="search">Cari Siswa</Label>
                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                            id="search"
                            placeholder="Nama siswa..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 border-blue-200 focus:ring-blue-500"
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-md border border-blue-200">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-blue-50">
                            <TableHead className="text-blue-900">Nama Siswa</TableHead>
                            <TableHead className="text-blue-900">Kelas</TableHead>
                            <TableHead className="text-blue-900">Mata Pelajaran</TableHead>
                            <TableHead className="text-blue-900">Tugas</TableHead>
                            <TableHead className="text-blue-900">Kuis</TableHead>
                            <TableHead className="text-blue-900">Essay</TableHead>
                            <TableHead className="text-blue-900">Kehadiran</TableHead>
                            {/* <TableHead className="text-blue-900">Status</TableHead> */}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredData.length > 0 ? (
                            filteredData.map((student) => (
                                <TableRow key={student.id} className="hover:bg-blue-50">
                                    <TableCell className="font-medium">{student.username}</TableCell>
                                    <TableCell>{student.level} - {student.className}</TableCell>
                                    <TableCell>{selectedCourse?.name}</TableCell>
                                    <TableCell>{student.countOfDoneSubmission} / {student.countOfTotalSubmission}</TableCell>
                                    <TableCell>{student.countOfDoneQuiz} / {student.countOfTotalQuiz}</TableCell>
                                    <TableCell>
                                        {student.countOfDoneEssay} / {student.countOfTotalEssay}
                                    </TableCell>
                                    <TableCell>{(student.countOfAttendedAttendance / student.countOfTotalAttendance) * 100 }%</TableCell>
                                    {/* <TableCell>
                                        <Badge className={getStatusColor(student.status)}>{student.status}</Badge>
                                    </TableCell> */}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                                    Tidak ada data yang sesuai dengan filter
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </>
    )
}

export default ReportStudentDetail
