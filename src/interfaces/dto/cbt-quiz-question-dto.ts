import { FileModuleInterface } from "../file-interface";
import { cbtQuizAnswerDto } from "./cbt-quiz-answer.dto";

export interface cbtQuizQuestionDto {
    id: string;
    cbtQuizId: string;
    question: string;
    isExisting: boolean

    CbtQuizQuestionModule: FileModuleInterface[]
    CbtQuizAnswer: cbtQuizAnswerDto[]
}