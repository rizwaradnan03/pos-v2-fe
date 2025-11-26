import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Book } from 'lucide-react'
import { Badge } from '../ui/badge'
import { ISCbtAssignPackage } from '@/interfaces/api/cbt-assign-package-api-interface'
import { Link } from 'react-router-dom'

export const CbtAssignPackageCard = ({ cbtAssignPackage, href }: { cbtAssignPackage: ISCbtAssignPackage, href?: string }) => {
    const colors = [
        "bg-blue-500",
        "bg-green-500",
        "bg-purple-500",
        "bg-orange-500",
        "bg-red-500",
        "bg-emerald-500",
        "bg-pink-500",
        "bg-indigo-500",
        "bg-yellow-500",
        "bg-teal-500",
        "bg-cyan-500",
        "bg-rose-500",
    ]

    const randomColor = colors[Math.floor(Math.random() * colors.length)]

    return (
        <Link to={href ?? "#"}>
            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
                <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div
                                className={`w-12 h-12 rounded-xl ${randomColor} flex items-center justify-center text-white text-xl font-bold shadow-lg`}
                            >
                                <Book />
                            </div>
                            <div>
                                <CardTitle className="text-lg font-bold text-gray-900">{cbtAssignPackage.CbtPackage?.name}</CardTitle>
                            </div>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">Mata Pelajaran:</span>
                        <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                            {cbtAssignPackage.CbtPackage?.CourseEdition?.Course?.name}
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">Tingkatan Kelas:</span>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            {cbtAssignPackage.CbtPackage?.CourseEdition?.ClassLevel?.title}
                        </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">Tahun Ajaran:</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            {cbtAssignPackage.CbtPackage?.CourseEdition?.AcademicYear?.title}
                        </Badge>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}