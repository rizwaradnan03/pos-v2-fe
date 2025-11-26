import { BookOpen } from "lucide-react"
import { Card, CardContent } from "../ui/card"
import { Link } from "react-router-dom"
import { ISAcademicYear } from "@/interfaces/api/academic-year-api-interface"

const AcademicYearCard = ({ academicYear, href }: { academicYear: ISAcademicYear, href: string }) => {

    return (
        <Link to={href}>
            <Card className={`group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-2 bg-white border-2 border-slate-200 ${academicYear.isActive ? "hover:border-green-300" : "hover:border-red-300" }`}>
                <CardContent className="p-8 text-center relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${academicYear.isActive ? "from-blue-50 to-green-50" : "from-orange-50 to-red-50" } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    <div className="relative z-10 space-y-4">
                        <BookOpen className={`w-12 h-12 mx-auto ${academicYear.isActive ? "text-green-500" : "text-red-500" } group-hover:scale-110 transition-transform`} />
                        <div>
                            <h2 className="text-sm font-medium text-slate-600 mb-2">Tahun Ajaran</h2>
                            <div className={`text-4xl font-bold text-slate-800 ${academicYear.isActive ? "group-hover:text-green-600" : "group-hover:text-red-600" } transition-colors`}>
                                {academicYear.title}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}

export default AcademicYearCard
