import { Calendar, Clock, FileText, Trophy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { dateFormattedDateWithTime } from "@/lib/date"

const ConditionCard = ({ title, deadLine, countOfQuestion, score, lastSavedAt }: { title: string, deadLine: Date | null, countOfQuestion?: number | null, score?: number | null, lastSavedAt: Date | null }) => {
    return (
        <Card className="shadow-sm border border-gray-200">
            <CardHeader>
                <CardTitle className="text-gray-900 text-lg font-semibold">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700">
                <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <span>
                        Deadline: {dateFormattedDateWithTime({ dateValue: deadLine })}
                    </span>
                </div>
                {countOfQuestion && (
                    <div className="flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <span>Jumlah Soal: {countOfQuestion} </span>
                    </div>
                )}
                <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span>
                        Terakhir Disimpan: {dateFormattedDateWithTime({ dateValue: lastSavedAt })}
                    </span>
                </div>
                {score != null ? (
                    <div className="flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-blue-600" />
                        <span>Nilai: {score}</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-blue-600" />
                        <span>Nilai: ?</span>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export default ConditionCard
