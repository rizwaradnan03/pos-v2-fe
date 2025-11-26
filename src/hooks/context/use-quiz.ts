import { QuizContext } from "@/contexts/quiz-context"
import { useContext } from "react"
import toast from "react-hot-toast"

export const UseQuiz = () => {
    const context = useContext(QuizContext)

    if(!context){
        toast.error("Use Quiz Harus Berada Didalam Context Provider")
    }

    return {...context}
}