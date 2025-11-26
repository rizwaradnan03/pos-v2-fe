import { FileModuleInterface } from "../file-interface"
import { manageCbtQuizStudentAnswerDto } from "./cbt-quiz-student-answer.dto"

export interface manageCbtQuizQuestionDto {
    id: string
    question: string
    cbtQuizId: string
    CbtQuizStudentAnswer: manageCbtQuizStudentAnswerDto[]
    CbtQuizQuestionModule: FileModuleInterface[]
}