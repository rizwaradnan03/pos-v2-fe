import { IDate } from "../date-interface";
import { ISCbtQuizQuestion } from "./cbt-quiz-question-api-interface";

export interface ISCbtQuizAnswer extends IDate {
    id: string
    cbtQuizQuestionId: string
    answer: string
    isRight: boolean

    CbtQuizQuestion?: ISCbtQuizQuestion
}