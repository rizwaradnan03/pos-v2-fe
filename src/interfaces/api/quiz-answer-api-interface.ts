import { IDate } from "../date-interface";
import { ISQuizQuestion } from "./quiz-question-api-interface";
import { ISQuizStudentAnswer } from "./quiz-student-answer-api-interface";

export interface ISQuizAnswer extends IDate {
  id: string;
  quizQuestionId: string;
  answer: string;
  isRight: boolean;
  QuizQuestion: ISQuizQuestion | null;

  QuizStudentAnswer: ISQuizStudentAnswer[] | null;
}
