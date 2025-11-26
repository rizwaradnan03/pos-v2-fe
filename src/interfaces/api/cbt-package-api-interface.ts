import { IDate } from "../date-interface";
import { ISCbt } from "./cbt-api-interface";
import { ISCbtEssay } from "./cbt-essay-api-interface";
import { ISCbtQuiz } from "./cbt-quiz-api-interface";
import { ISCourseEdition } from "./course-edition-api-interface";

export interface ISCbtPackage extends IDate {
    id: string;
    courseEditionId: string;
    name: string;
    cbtId: string;

    CourseEdition?: ISCourseEdition
    Cbt?: ISCbt

    CbtQuiz?: ISCbtQuiz
    CbtEssay?: ISCbtEssay
}