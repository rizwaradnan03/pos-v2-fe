import { ISCbtEssayQuestionModule } from "../api/cbt-essay-question-module-api-interface"
import { FileModuleInterface } from "../file-interface"

export interface manageCbtEssayQuestionDto {
    id: string
    cbtEssayId: string
    isExisting: boolean
    question: string
    answer: string
    CbtEssayQuestionModule: FileModuleInterface[]
}

export interface manageCbtEssayQuestionForStudentCbtPurposeDto {
    id: string
    question: string
    cbtEssayId: string
    CbtEssayStudentAnswer: {id: string, answer: string, cbtEssayQuestionId: string, cbtStudentSignId: string},
    CbtEssayQuestionModule: ISCbtEssayQuestionModule[]
}