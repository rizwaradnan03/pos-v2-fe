import { IDate } from "../date-interface";
import { ISQuizAnswer } from "./quiz-answer-api-interface";
import { ISQuizQuestion } from "./quiz-question-api-interface";

export interface ISQuizStudentAnswer extends IDate {
  id: string;
  quizQuestionId: string;
  quizAnswerId: string;
  studentId: string;
  isSelected: boolean
  QuizQuestion: ISQuizQuestion | null;
  QuizAnswer: ISQuizAnswer | null;
  Student: ISQuizStudentAnswer | null;
}