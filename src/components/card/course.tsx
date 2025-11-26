import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import { BookOpen, ChevronRight, Users, Clock, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

interface CourseCardProps {
  title: string
  href: string
  level?: string
  index?: number
  classs: string
  academicYear: string;
}

const CourseCard = ({ title, href, level, index = 0, classs, academicYear }: CourseCardProps) => {
  const gradients = [
    "from-blue-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-orange-500 to-red-600",
    "from-purple-500 to-pink-600",
    "from-teal-500 to-cyan-600",
    "from-indigo-500 to-blue-600",
  ]

  const selectedGradient = gradients[index % gradients.length]

  return (
    <Link to={href} className="group block">
      <Card
        className={cn(
          "relative overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white",
          classs,
        )}
      >
        <div className={cn("h-32 bg-gradient-to-br relative", selectedGradient)}>
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute top-4 left-4">
            <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="absolute top-4 right-4">
            <ChevronRight className="h-5 w-5 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
          </div>
        </div>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-row gap-4">
          {academicYear && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs font-medium">
                <Calendar className="h-3 w-3 mr-1" />
                {academicYear}
              </Badge>
            </div>
          )}
          {level && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs font-medium">
                <Users className="h-3 w-3 mr-1" />
                {level}{classs}
              </Badge>
            </div>
          )}
          </div>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>Aktif</span>
            </div>
            <div className="flex items-center gap-1 text-blue-600 font-medium group-hover:gap-2 transition-all duration-200">
              <span>Lihat Detail</span>
              <ChevronRight className="h-4 w-4" />
            </div>
          </div>
        </CardContent>
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </Card>
    </Link>
  )
}

export default CourseCard
