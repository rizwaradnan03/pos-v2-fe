import { BookHeadphones, BookOpen, Calendar, CheckCircle, Laptop, Paperclip, Users } from "lucide-react"
import StatisticNumberWithTitleCard from "../card/statistic-number-with-title-card"
import { IReport } from "@/interfaces/api/report-api-interface"

const TeacherReportHeader = ({report}: {report: IReport}) => {
    return (
        <div className="flex flex-col gap-4">
            <div className="grid gap-4 md:grid-cols-4">
                <StatisticNumberWithTitleCard Icon={Users} title="Total Siswa" number={report.totalStudent} description="Siswa aktif" color="blue" />
                <StatisticNumberWithTitleCard Icon={BookOpen} title="Total Kelas" number={report.totalClass} description="Kelas diampu" color="green" />
                <StatisticNumberWithTitleCard Icon={Calendar} title="Total Pertemuan" number={report.totalLesson} description="Pertemuan selesai" color="orange" />
                <StatisticNumberWithTitleCard Icon={BookHeadphones} title="Total Modul" number={report.totalLessonModule} description="Modul pembelajaran" color="purple" />
            </div>
            <div className="grid gap-4 md:grid-cols-4">
                <StatisticNumberWithTitleCard Icon={CheckCircle} title="Total Absensi" number={report.totalAttendance} color="green" />
                <StatisticNumberWithTitleCard Icon={Paperclip} title="Total Tugas" number={report.totalSubmission} color="blue" />
                <StatisticNumberWithTitleCard Icon={BookOpen} title="Total Quiz" number={report.totalQuiz} color="orange" />
                <StatisticNumberWithTitleCard Icon={Laptop} title="Total Essay" number={report.totalEssay} color="purple" />
            </div>
        </div>
    )
}

export default TeacherReportHeader
