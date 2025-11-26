import { ArrowLeft } from 'lucide-react'
import { Button } from './ui/button'
import { Link } from 'react-router-dom'

export const Redirect = ({backUrl, title}: {backUrl : string, title: string}) => {
  return (
    <div className="flex items-center gap-2 mb-6">
      <Button variant="outline" size="icon" asChild>
        <Link to={backUrl}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </Button>
      <h1 className="text-2xl font-bold">{title}</h1>
    </div>
  )
}
