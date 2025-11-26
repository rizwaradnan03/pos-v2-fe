import { Card, CardContent, CardHeader } from "../ui/card"
import { Link } from "react-router-dom"
import { Badge } from "../ui/badge"
import { ISCbtBatch } from "@/interfaces/api/cbt-batch-api-interface"
import { Target } from "lucide-react"
import { useEffect, useState } from "react"
import { dateEpoch } from "@/lib/date"
import CountDown from "../count-down"

export const CbtBatchCard = ({ cbtBatch, href }: { cbtBatch: ISCbtBatch, href?: string }) => {

    const [properties, setProperties] = useState({
        status: "ongoing",
        statusColor: "bg-blue-100 text-blue-800",
    })

    useEffect(() => {
        const now = dateEpoch({ dateValue: new Date() })
        const startedAt = dateEpoch({ dateValue: cbtBatch.startedAt })
        const endedAt = dateEpoch({ dateValue: cbtBatch.endedAt })

        if (startedAt <= now && endedAt > now) {
            setProperties({
                status: "ongoing",
                statusColor: "bg-blue-100 text-blue-800",
            })
        }else if(startedAt > now && endedAt > now){
            setProperties({
                status: "scheduled",
                statusColor: "bg-yellow-100 text-yellow-800",
            })
        }else if(startedAt < now && endedAt < now){
            setProperties({
                status: "completed",
                statusColor: "bg-green-100 text-green-800",
            })
        }
    }, [cbtBatch])

    return (
        <Link to={href ?? "#"}>
            <Card
                className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
                <div className={`absolute top-0 left-0 w-full h-2 bg-blue-500`} />

                <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-3 rounded-xl bg-blue-500 bg-opacity-10`}>
                                <Target className="h-6 w-6 text-gray-700" />
                            </div>
                        </div>
                        <Badge className={properties.statusColor}>{properties.status == "ongoing" ? "Berlangsung" : properties.status == "completed" ? "Selesai" : "Terjadwal"}</Badge>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* ID Batch Besar */}
                    <div className="text-center">
                        <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">{cbtBatch.name}</h2>
                    </div>

                    {/* Durasi Ujian */}
                    <div className="flex items-center justify-center gap-2 p-4 bg-gray-50 rounded-lg">
                        {/* <span className="text-xl font-bold text-purple-600">{timeformatTime(properties.duration)}</span> */}
                        <CountDown target={cbtBatch.endedAt} />
                        <span className="text-sm text-muted-foreground">Durasi Ujian</span>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
