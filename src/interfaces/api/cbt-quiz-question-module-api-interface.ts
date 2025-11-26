import { IDate } from "../date-interface";
import { ISCbtQuizQuestion } from "./cbt-quiz-question-api-interface";

export interface ISCbtQuizQuestionModule extends IDate {
    id: string
    name: string
    cbtQuizQuestionId: string
    file: string

    CbtQuizQuestion?: ISCbtQuizQuestion
}