import { Badge } from "../ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { useEffect, useState } from "react"
import { ISClassLevel } from "@/interfaces/api/class-level-api-interface"
import { Link } from "react-router-dom"
import { ISAcademicYear } from "@/interfaces/api/academic-year-api-interface"
import { Calendar } from "lucide-react"

const ClassCard = ({ type, classLevel, academicYear, href }: { type: "green" | "purple" | "blue", classLevel: ISClassLevel, academicYear: ISAcademicYear | undefined, href: string }) => {
    const [typeClassName, setTypeClassName] = useState<{ color: string, bgColor: string, textColor: string }>({
        color: "from-blue-500 to-blue-600",
        bgColor: "bg-blue-50",
        textColor: "text-blue-600",
    })


    useEffect(() => {
        if (type == "blue") {
            setTypeClassName({
                color: "from-blue-500 to-blue-600",
                bgColor: "bg-blue-50",
                textColor: "text-blue-600",
            })
        } else if (type == "purple") {
            setTypeClassName({
                color: "from-purple-500 to-purple-600",
                bgColor: "bg-purple-50",
                textColor: "text-purple-600",
            })
        } else if (type == "green") {
            setTypeClassName({
                color: "from-green-500 to-green-600",
                bgColor: "bg-green-50",
                textColor: "text-green-600",
            })
        }
    }, [])

    return (
        <Card
            key={classLevel?.title}
            className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-lg hover:-translate-y-2"
        >
            <CardHeader className={`${typeClassName.bgColor} rounded-t-lg`}>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className={`text-lg font-semibold ${typeClassName.textColor}`}>{classLevel.title}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">Tingkatan kelas</p>
                    </div>
                    <Badge variant="secondary" className={`${typeClassName.textColor} bg-white`}>
                        {import.meta.env.VITE_LEVEL}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="p-6">
                <div className="flex justify-center mb-6">
                    <div
                        className={`w-24 h-24 rounded-full bg-gradient-to-br ${typeClassName.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                        <span className="text-4xl font-bold text-white">{classLevel?.title}</span>
                    </div>
                </div>

                {/* Stats */}
                <div className="space-y-3">
                    {/* <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                            <Users className="w-4 h-4" />
                            <span>Siswa</span>
                        </div>
                        <span className="font-semibold text-gray-900">{classItem.students}</span>
                    </div> */}

                    {/* <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                            <BookOpen className="w-4 h-4" />
                            <span>Mata Pelajaran</span>
                        </div>
                        <span className="font-semibold text-gray-900">{classItem.subjects}</span>
                    </div> */}

                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span>Tahun Ajaran</span>
                        </div>
                        <span className="font-semibold text-gray-900">{academicYear?.title}</span>
                    </div>
                </div>

                {/* Action Button */}
                <div className="mt-6 w-full">
                    <Link
                        className={`block text-center w-full py-2 px-4 rounded-lg bg-gradient-to-r ${typeClassName.color} text-white font-medium hover:opacity-90 transition-opacity duration-200`}
                        to={href}
                    >
                        Masuk
                    </Link>

                </div>
            </CardContent>
        </Card>
    )
}

export default ClassCard
