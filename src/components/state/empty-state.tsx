import { Card, CardContent } from '../ui/card'
import { ArrowRight, MessageCircleQuestion, PlusCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'

export const EmptyStateCard = ({ title, description, href, footerText }: { title: string, description: string, href: string, footerText: string }) => {
    return (
        <div className="flex items-center justify-center w-full h-screen">
            <Card className="w-full max-w-md border-dashed">
                <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-6 py-8">
                        <div className="bg-yellow-50 p-3 rounded-full">
                            <MessageCircleQuestion className="h-12 w-12 text-yellow-600" />
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-xl font-semibold text-gray-900">Belum Ada {title}</h3>
                            <p className="text-gray-500 max-w-sm">
                                {description}
                            </p>
                        </div>

                        <Link to={href} className="w-full max-w-xs">
                            <Button className="w-full gap-2 bg-yellow-600 hover:bg-yellow-700">
                                <PlusCircle className="h-4 w-4" />
                                {title}
                                <ArrowRight className="h-4 w-4 ml-auto" />
                            </Button>
                        </Link>

                        <p className="text-sm text-gray-400 max-w-xs">
                            {footerText}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

import { MessageSquareOff } from "lucide-react"

export const EmptyStateTable = ({ message = "Tidak ada data ditemukan." }: { message?: string }) => {
  return (
    <div className="w-full py-12 flex flex-col items-center justify-center text-center text-gray-500">
      <MessageSquareOff className="h-10 w-10 mb-4 text-gray-400" />
      <p className="text-sm">{message}</p>
    </div>
  )
}