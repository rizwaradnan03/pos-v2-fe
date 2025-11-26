import { IDate } from "../date-interface";
import { ISEssayQuestion } from "./essay-question-api-interface";
import { ISEssayStudentSign } from "./essay-student-sign-api-interface";
import { ISLesson } from "./lesson-api-interface";

export interface ISEssay extends IDate {
  id: string;
  title: string;
  description: string | null;
  lessonId: string;
  startedAt: Date;
  endedAt: Date;
  isActive: boolean;
  isAiCheck: boolean
  isRepeatable: boolean
  Lesson: ISLesson | null;

  EssayQuestion: ISEssayQuestion[] | null;
  EssayStudentSign: ISEssayStudentSign[] | null;
}