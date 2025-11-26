import { IDate } from "../date-interface";
import { ISQuizAnswer } from "./quiz-answer-api-interface";
import { ISQuiz } from "./quiz-api-interface";
import { ISQuizQuestionModule } from "./quiz-question-module-api-interface";
import { ISQuizStudentAnswer } from "./quiz-student-answer-api-interface";

export interface ISQuizQuestion extends IDate {
  id: string;
  quizId: string;
  question: string;
  Quiz: ISQuiz | null;

  QuizAnswer: ISQuizAnswer[] | null;
  QuizStudentAnswer: ISQuizStudentAnswer[] | null;
  QuizQuestionModule: ISQuizQuestionModule[] | null;
}