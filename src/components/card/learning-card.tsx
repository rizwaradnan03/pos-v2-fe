import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Brain,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  FileText,
  PenTool,
  Target,
  User,
  XCircle,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";

export const LearningCard = ({ data, type, theme, onItemClick }: { data: any, type: 'attendance' | 'submission' | 'essay' | 'quiz', theme: 'blue' | 'green' | 'purple' | 'orange', onItemClick: (item: any, type: string) => void }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [themeStyle, setThemeStyle] = useState({
    borderColor: 'border-blue-200',
    textColor: 'text-blue-500',
    lightColor: 'bg-blue-50',
    color: "bg-blue-500",
    icon: User
  })
  const [completed, setCompleted] = useState<number>(0)

  const setColor = () => {
    if (theme == 'blue') {
      setThemeStyle({
        borderColor: 'border-blue-200',
        textColor: 'text-blue-500',
        lightColor: 'bg-blue-50',
        color: "bg-blue-500",
        icon: User
      })
    } else if (theme == "green") {
      setThemeStyle({
        borderColor: 'border-green-200',
        textColor: 'text-green-500',
        lightColor: 'bg-green-50',
        color: "bg-green-500",
        icon: FileText
      })
    } else if (theme == "purple") {
      setThemeStyle({
        borderColor: 'border-purple-200',
        textColor: 'text-purple-500',
        lightColor: 'bg-purple-50',
        color: "bg-purple-500",
        icon: Brain
      })
    } else if (theme == "orange") {
      setThemeStyle({
        borderColor: 'border-orange-200',
        textColor: 'text-orange-500',
        lightColor: 'bg-orange-50',
        color: "bg-orange-500",
        icon: PenTool
      })
    }
  }

  const countCompleted = () => {
    setCompleted(
      data.filter((d: any) => {
        switch (type) {
          case "attendance":
            return d.isPresent === true;
          case "submission":
          case "essay":
          case "quiz":
            return d.isDone === true || d.isCompleted === true;
          default:
            return false;
        }
      }).length
    );
  }

  useEffect(() => {
    setColor()
    countCompleted()
  }, [])

  const getStatusBadge = (item: any) => {
    const isCompleted = item.isPresent || item.isDone || item.isCompleted
    const isOverdue = !isCompleted && item?.endedAt && new Date(item.endedAt) < new Date()

    if (isCompleted) {
      return (
        <Badge className="bg-green-100 text-green-800 border-green-200">
          <Check className="w-3 h-3 mr-1" />
          Selesai
        </Badge>
      )
    } else if (isOverdue) {
      return (
        <Badge className="bg-red-100 text-red-800 border-red-200">
          <XCircle className="w-3 h-3 mr-1" />
          Terlewat
        </Badge>
      )
    } else {
      return (
        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
          <Clock className="w-3 h-3 mr-1" />
          Pending
        </Badge>
      )
    }
  }

  const completionPercentage = data.length > 0 ? Math.round((completed / data.length) * 100) : 0

  return (
    <Card className={`group hover:shadow-lg transition-all duration-300 border-2 ${themeStyle.borderColor} hover:border-opacity-60 bg-gradient-to-br from-white to-gray-50`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div
            className={`p-3 rounded-xl ${themeStyle.lightColor} group-hover:scale-110 transition-transform duration-300`}
          >
            {/* <themeStyle.icon className={`h-6 w-6 ${themeStyle.textColor}`} /> */}
            <User />
          </div>
          <div className="text-right">
            <Badge variant="secondary" className="text-sm font-semibold">
              {data.length} Item
            </Badge>
            <div className="text-xs text-muted-foreground mt-1">{completionPercentage}% Selesai</div>
          </div>
        </div>

        <div className="space-y-2">
          <CardTitle className={`text-xl font-bold ${themeStyle.textColor}`}>{type.toLocaleUpperCase()}</CardTitle>
          <CardDescription className="text-sm"></CardDescription>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${themeStyle.color}`}
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {data.length === 1 ? (
          <div
            className="p-4 rounded-lg bg-white border border-gray-100 hover:border-gray-200 cursor-pointer transition-all duration-200 hover:shadow-md"
            onClick={() => onItemClick(data[0], type)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-1">{data[0].title || data[0]?.title}</h4>
                <div className="flex items-center text-xs text-gray-500 space-x-3">
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    Hari ini
                  </span>
                  <span className="flex items-center">
                    <Target className="w-3 h-3 mr-1" />
                    {type}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusBadge(data[0])}
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {isExpanded ? (
              <ScrollArea className="h-64">
                <div className="space-y-2 pr-2">
                  {data.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg bg-white border border-gray-100 hover:border-gray-200 cursor-pointer transition-all duration-200 hover:shadow-sm"
                      onClick={() => onItemClick(item, type)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 text-sm truncate">
                            {type == "attendance" ? item.Attendance.title : type == "essay" ? item.Essay.title : type == "quiz" ? item.Quiz.title : type == "submission" ? item.Submission.title : null}
                          </h4>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <Calendar className="w-3 h-3 mr-1" />
                            <span>Item {index + 1}</span>
                          </div>
                        </div>
                        {getStatusBadge(item)}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            ) : (
              <div className="text-center py-6">
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {completed}/{data.length}
                </div>
                <div className="text-sm text-gray-500 mb-4">Item telah diselesaikan</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-green-50 p-2 rounded-lg">
                    <div className="font-semibold text-green-800">{completed}</div>
                    <div className="text-green-600">Selesai</div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded-lg">
                    <div className="font-semibold text-gray-800">{data.length - completed}</div>
                    <div className="text-gray-600">Pending</div>
                  </div>
                </div>
              </div>
            )}

            <Button
              variant="ghost"
              className="w-full justify-between hover:bg-gray-50"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <span>{isExpanded ? "Tutup Detail" : "Lihat Semua"}</span>
              <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
