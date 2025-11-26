import { ISQuizAnswer } from "../api/quiz-answer-api-interface";

export interface quizStudentAnswerUpdateSchema {
    id: string;
    isSelected: boolean;
}

export interface QuizStudentAnswerDto {
    id?: string;
    QuizAnswer: ISQuizAnswer;
    quizQuestionId?: string;
    isSelected: boolean;
}

export interface manageQuizStudentAnswerStudentDto {
    id: string;
    isSelected: boolean;
    answer?: string;
    quizAnswerId: string;
    quizQuestionId: string;
    quizStudentSignId: string;
    isBorrowed?: boolean;
}