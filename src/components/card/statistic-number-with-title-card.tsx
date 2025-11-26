import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"

const StatisticNumberWithTitleCard = ({ Icon, title, number, description, color }: { Icon: React.ElementType, title: string, number: number, description?: string, color: string }) => {
    const [classNameProps, setClassNameProps] = useState({
        border: "",
        icon: "",
        number: "",
        trend: "",
    })

    const getColorClasses = (scheme: string) => {
        switch (scheme) {
            case "green":
                return {
                    border: "border-green-200",
                    icon: "text-green-600",
                    number: "text-green-600",
                    trend: "text-green-600",
                }
            case "orange":
                return {
                    border: "border-orange-200",
                    icon: "text-orange-600",
                    number: "text-orange-600",
                    trend: "text-orange-600",
                }
            case "purple":
                return {
                    border: "border-purple-200",
                    icon: "text-purple-600",
                    number: "text-purple-600",
                    trend: "text-purple-600",
                }
            default:
                return {
                    border: "border-blue-200",
                    icon: "text-blue-600",
                    number: "text-blue-600",
                    trend: "text-blue-600",
                }
        }
    }

    useEffect(() => {
        if (color) {
            setClassNameProps(getColorClasses(color))
        }
    }, [color])



    return (
        <Card className={`${classNameProps.border} hover:shadow-md transition-shadow duration-200`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
                <div className={`p-2 rounded-lg bg-${color}-50`}>
                    <Icon className={`h-4 w-4 ${classNameProps.icon}`} />
                </div>
            </CardHeader>
            <CardContent>
                <div className={`text-2xl font-bold ${classNameProps.number} mb-1`}>
                    {typeof number === "number" ? number.toLocaleString() : number}
                </div>
                <div className="flex items-center justify-between">
                    {description && <p className="text-xs text-gray-500">{description}</p>}
                    {/* {trend && (
                        <span className={`text-xs font-medium ${colors.trend} flex items-center gap-1`}>
                            <TrendingUp className="h-3 w-3" />
                            {trend}
                        </span>
                    )} */}
                </div>
            </CardContent>
        </Card>
    )
}

export default StatisticNumberWithTitleCard
