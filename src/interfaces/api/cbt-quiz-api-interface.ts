import { IDate } from "../date-interface";
import { ISCbtPackage } from "./cbt-package-api-interface";
import { ISCbtQuizQuestion } from "./cbt-quiz-question-api-interface";

export interface ISCbtQuiz extends IDate {
    id: string
    title: string
    cbtPackageId: string

    CbtPackage?: ISCbtPackage
    CbtQuizQuestion?: ISCbtQuizQuestion[]
}