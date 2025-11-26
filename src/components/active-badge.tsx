import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"

const ActiveBadge = ({ text, type }: { text: string, type: "active" | "inactive" | "due" }) => {
    const [className, setClassName] = useState<{ border: string, badge: string }>({
        badge: "",
        border: ""
    })

    useEffect(() => {
        if (type == "active") {
            setClassName({
                badge: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-green-200 dark:border-green-800",
                border: "bg-green-500"
            })
        }else if(type == "inactive"){
            setClassName({
                badge: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 border-red-200 dark:border-red-800",
                border: "bg-red-500"
            })
        }else if(type == "due"){
            setClassName({
                badge: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800",
                border: "bg-yellow-500"
            })
        }
    }, [])


    return (
        <Badge
            variant="secondary"
            className={`${className.badge} `}
        >
            <div className={`w-2 h-2 ${className.border} rounded-full mr-2`} />
            {text}
        </Badge>
    )
}

export default ActiveBadge
