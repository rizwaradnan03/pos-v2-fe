import { ISCbtEssay } from "./cbt-essay-api-interface"
import { ISCbtEssayQuestionModule } from "./cbt-essay-question-module-api-interface"

export interface ISCbtEssayQuestion {
    id: string
    question: string
    answer: string
    cbtEssayId: string

    CbtEssay?: ISCbtEssay
    CbtEssayQuestionModule?: ISCbtEssayQuestionModule[]
}

export interface ISCbtEssayQuestionForManagePurpose {
    id: string
    question: string
    cbtEssayId: string
    CbtEssayStudentAnswer: {id: string, answer: string, cbtEssayQuestionId: string, cbtStudentSignId: string},
    CbtEssayQuestionModule: ISCbtEssayQuestionModule[]
}