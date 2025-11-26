import { FileModuleInterface } from "../file-interface";

export interface createSubmissionDto {
    id: string
    title: string;
    description: string;
    lessonId: string;
    dueDate: string;
    SubmissionModule: FileModuleInterface[]
}

export interface updateSubmissionDto {
    id: string
    title: string;
    description: string;
    lessonId: string;
    dueDate: string;
    SubmissionModule: FileModuleInterface[]
}