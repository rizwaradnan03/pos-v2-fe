export interface QuizAnswerDto {
    id?: string;
    quizQuestionId?: string;
    answer: string;
    isRight: boolean;
}