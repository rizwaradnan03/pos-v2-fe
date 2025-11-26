import { ArrowRight, Calendar } from "lucide-react"
import ActiveBadge from "../active-badge"
import TeacherLessonEdit from "../form/teacher/lesson/teacher-lesson-edit"
import { Card, CardContent, CardHeader } from "../ui/card"
import { dateFormattedDate } from "@/lib/date"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"
import { ISLesson } from "@/interfaces/api/lesson-api-interface"
import { jwtGetDecodedAccessToken } from "@/lib/jwt"

const LessonCard = ({lesson, index, href}: {lesson: ISLesson, index: number, href: string}) => {
    return (
        <Card
            key={lesson.id}
            className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm bg-white dark:bg-gray-900"
        >
            <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500" />

            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <ActiveBadge text="Aktif" type="active" />
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                            #{index + 1}
                        </span>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 flex-1">
                        {lesson.title}
                    </h3>
                    {jwtGetDecodedAccessToken()?.role == "TEACHER" && (
                        <TeacherLessonEdit lessonId={lesson.id} key={index} />
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>{dateFormattedDate({ dateValue: lesson.createdAt })}</span>
                    </div>
                </div>

                <Link
                    to={href}
                    className="block w-full"
                >
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md group-hover:shadow-lg transition-all duration-300">
                        <span>Lihat Detail</span>
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>
            </CardContent>
        </Card>
    )
}

export default LessonCard
