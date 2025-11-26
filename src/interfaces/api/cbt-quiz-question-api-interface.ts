import { manageCbtQuizStudentAnswerDto } from "../dto/cbt-quiz-student-answer.dto"
import { ISCbtQuizAnswer } from "./cbt-quiz-answer-api-interface"
import { ISCbtQuiz } from "./cbt-quiz-api-interface"
import { ISCbtQuizQuestionModule } from "./cbt-quiz-question-module-api-interface"

export interface ISCbtQuizQuestion {
    id: string
    question: string
    cbtQuizId: string

    CbtQuiz?: ISCbtQuiz
    CbtQuizQuestionModule?: ISCbtQuizQuestionModule[]
    CbtQuizAnswer?: ISCbtQuizAnswer[]
}

export interface ISCbtQuizQuestionDtoForManagePurpose {
    id: string
    question: string
    cbtQuizId: string
    CbtQuizStudentAnswer: manageCbtQuizStudentAnswerDto[]
    CbtQuizQuestionModule: ISCbtQuizQuestionModule[]
}