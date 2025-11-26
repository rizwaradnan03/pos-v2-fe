import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { IReport } from "@/interfaces/api/report-api-interface"

const ReportSummary = ({report}: {report: IReport}) => {
    return (
        <>
            <Separator />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {report.summaryOfAttendance.map((cls, index) => (
                    <Card key={index} className="border-blue-200">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg text-blue-900">{cls.level} - {cls.name}</CardTitle>
                            <CardDescription>{cls.students} siswa</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {/* <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Rata-rata:</span>
                                    <span className="font-medium text-blue-600">{2}</span>
                                </div> */}
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Kehadiran:</span>
                                    <span className="font-medium text-green-600">{cls.average}%</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
                )}
            </div>
        </>
    )
}

export default ReportSummary
