import { IDate } from "../date-interface";
import { manageQuizQuestionStudentDto } from "../dto/quiz-question-dto";
import { ISQuiz } from "./quiz-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISQuizStudentSign extends IDate {
  id: string;
  quizId: string;
  Quiz: ISQuiz | null;
  studentId: string;
  Student: ISUser | null;
  isDone: boolean;
}

export interface ICQuizStudentSignQuizzes extends ISQuizStudentSign {
  Quiz: ISQuiz | null;
  Quizzes: manageQuizQuestionStudentDto[]
}