import { IFQuizAnswer, IFQuizModules, IFQuizQuestion } from "./form-interface";

export interface IPSQuizzes {
    quizQuestions: IFQuizQuestion[];
    quizAnswers: IFQuizAnswer[][];
    quizQuestionModules: IFQuizModules[];
}