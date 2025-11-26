import { IDate } from "../date-interface";
import { ISCbtEssayQuestion } from "./cbt-essay-question-api-interface";

export interface ISCbtEssayQuestionModule extends IDate {
    id: string
    name: string
    cbtEssayQuestionId: string
    file: string

    CbtEssayQuestion?: ISCbtEssayQuestion
}