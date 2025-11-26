import React from "react"
import { Card, CardContent } from "../ui/card"

const TableCard = ({children}: {children: React.ReactNode}) => {
  return (
    <Card className="rounded-sm p-2 shadow-sm m-4">
        <CardContent>
            {children}
        </CardContent>
    </Card>
  )
}

export default TableCard
