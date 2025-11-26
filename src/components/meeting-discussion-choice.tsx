import { useState } from "react"
import { Video, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import DiscussionTrigger from "./discussion/discussion"
import { useLocation, useNavigate } from "react-router-dom"

export const MeetingDiscussionChoice = ({ lessonId }: { lessonId: string }) => {
    const location = useLocation()
    const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false)

  const handleMeeting = () => {
    navigate(location.pathname + "/meeting")

    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Meeting and Discussion Options */}
      <div
        className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Meeting Button */}
        <Button
          onClick={handleMeeting}
          size="icon"
          className="h-12 w-12 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          <Video className="h-5 w-5" />
          <span className="sr-only">Start Meeting</span>
        </Button>

        {/* Discussion Button */}
        <DiscussionTrigger lessonId={lessonId as string} />
      </div>

      {/* Main Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        className={`h-14 w-14 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 ${
          isOpen ? "rotate-45" : "rotate-0"
        } hover:scale-105`}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
        <span className="sr-only">Toggle Options</span>
      </Button>
    </div>
  )
}
