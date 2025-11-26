import { ISQuizQuestionModule } from "../api/quiz-question-module-api-interface";
import { FileModuleInterface } from "../file-interface";
import { QuizAnswerDto } from "./quiz-answer.dto";
import { manageQuizStudentAnswerStudentDto, QuizStudentAnswerDto } from "./quiz-student-answer.dto";

export interface QuizQuestionDto {
    id?: string;
    quizId?: string;
    question: string;
    isExisting: boolean;

    QuizModule: FileModuleInterface[]
    QuizAnswer?: QuizAnswerDto[];
    QuizStudentAnswer?: QuizStudentAnswerDto[]
}

export interface manageQuizQuestionStudentDto {
    id: string;
    quizId: string;
    question: string;

    QuizQuestionModule: ISQuizQuestionModule[] | FileModuleInterface[]
    QuizStudentAnswer: manageQuizStudentAnswerStudentDto[]
}