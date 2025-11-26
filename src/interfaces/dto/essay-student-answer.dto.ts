import { ISEssayQuestionModule } from "../api/essay-question-module-api-interface";

export interface essayStudentAnswerUpdateSchema {
    id: string;
    essayQuestionId: string;
    answer: string;
    createdAt: Date;
    updatedAt: Date;
}

// export interface teacherCreateEssayQuestionSchema {
//     id?: string;
//     question: string;
//     answer: string;
//     questionModule: essayQuestionModuleSchema[];
// }

export interface studentCreateEssayQuestionSchema {
    id?: string;
    essayQuestionId: string;
    essayId: string;
    question: string;
    answer: string;
    createdAt: Date;
    updatedAt: Date;
    EssayStudentAnswer: essayStudentAnswerUpdateSchema; 
    EssayQuestionModule: ISEssayQuestionModule[]
}

export interface essayStudentAnswerCheckDto {
    id: string
    isRight: "TRUE" | "FALSE" | "NOT_RATED"
}