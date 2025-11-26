import { FileModuleInterface } from "../file-interface";

export interface teacherCreateEssayQuestionSchema {
    id?: string;
    essayId: string;
    question: string;
    answer: string;
    isExisting: boolean;
    EssayQuestionModule: FileModuleInterface[];
}

export interface EssayQuestionDto {
    id?: string;
    essayId: string;
    question: string;
    answer: string;
    isExisting: boolean;

    EssayQuestionModule: FileModuleInterface[]
}