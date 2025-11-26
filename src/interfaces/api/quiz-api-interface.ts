import { IDate } from "../date-interface";
import { ISLesson } from "./lesson-api-interface";
import { ISQuizQuestion } from "./quiz-question-api-interface";
import { ISQuizStudentSign } from "./quiz-student-sign-api-interface";

export interface ISQuiz extends IDate {
  id: string;
  lessonId: string;
  Lesson: ISLesson | null;
  title: string;
  description: string;
  isActive: boolean;
  startedAt: Date;
  endedAt: Date;

  QuizQuestion: ISQuizQuestion[] | null;
  QuizStudentSign: ISQuizStudentSign[] | null;
}

export interface IFQuiz {
  id?: string;
  lessonId: string;
  title: string;
  isActive: boolean;
  startAt: Date;
  endedAt: Date;
  QuizQuestion: ISQuizQuestion[]
}