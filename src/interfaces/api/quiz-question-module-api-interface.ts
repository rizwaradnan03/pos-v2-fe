import { IDate } from "../date-interface";
import { ISQuizQuestion } from "./quiz-question-api-interface";

export interface ISQuizQuestionModule extends IDate {
  id: string;
  name: string;
  quizQuestionId: string;
  file: string;

  QuizQuestion: ISQuizQuestion | null;
}