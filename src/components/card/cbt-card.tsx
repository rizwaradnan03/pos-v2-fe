import { ISCbt } from "@/interfaces/api/cbt-api-interface"
import { Card, CardContent } from "../ui/card"
import ActiveBadge from "../active-badge"
import { Link } from "react-router-dom"

export const CbtCard = ({ cbt, href }: { cbt: ISCbt, href: string }) => {

    return (
        <Link to={href}>
            <Card className="hover:shadow-lg transition-shadow duration-200">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div className="font-mono text-lg font-semibold text-gray-900">{cbt.name}</div>
                        <ActiveBadge text="Aktif" type="active" />
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
