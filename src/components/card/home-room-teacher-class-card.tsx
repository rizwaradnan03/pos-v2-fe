import { Users, GraduationCap } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ISHomeRoomTeacherClass } from "@/interfaces/api/home-room-teacher-class-api-interface"
import { Link, useLocation } from "react-router-dom"

export default function HomeroomTeacherCard({ homeRoomTeacherClass }: { homeRoomTeacherClass: ISHomeRoomTeacherClass }) {
  const {pathname} = useLocation()

  return (
    <Link to={pathname + "/" + homeRoomTeacherClass.id}>
      <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold text-gray-800">{homeRoomTeacherClass.Class.name}</CardTitle>
              </div>
            </div>
            <Badge
              className={`${homeRoomTeacherClass.Class.isActive ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"
                }`}
              variant="outline"
            >
              {homeRoomTeacherClass.Class.isActive ? "Aktif" : "Tidak Aktif"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Tingkatan:</span>
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
              {homeRoomTeacherClass.Class.ClassLevel.title}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Tahun Ajaran:</span>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {homeRoomTeacherClass.Class.AcademicYear.title}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Jumlah Siswa:</span>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-semibold text-gray-800">{homeRoomTeacherClass.Class.ClassStudent.length} siswa</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
