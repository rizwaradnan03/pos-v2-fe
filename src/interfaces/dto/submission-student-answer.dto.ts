import { FileModuleInterface } from "../file-interface";

export interface manageSubmissionStudentAnswerDto {
    id?: string;
    submissionStudentSignId: string;
    optionalAnswer?: string;

    SubmissionAnswerModule: FileModuleInterface[]
}