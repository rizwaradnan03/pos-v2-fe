import { IDate } from "../date-interface";
import { ISCbtEssayQuestion } from "./cbt-essay-question-api-interface";
import { ISCbtPackage } from "./cbt-package-api-interface";

export interface ISCbtEssay extends IDate {
    id: string
    title: string
    cbtPackageId: string

    CbtPackage?: ISCbtPackage
    CbtEssayQuestion?: ISCbtEssayQuestion[]
}