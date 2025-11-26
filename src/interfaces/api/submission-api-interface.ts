import { IDate } from "../date-interface";
import { ISLesson } from "./lesson-api-interface";
import { ISSubmissionAnswer } from "./submission-answer-api-interface";
import { ISSubmissionModule } from "./submission-module-api-interface";
import { ISSubmissionStudentSign } from "./submission-student-sign-api-interface";

export interface ISSubmission extends IDate {
  id: string;
  lessonId: string;
  description: string | null;
  Lesson: ISLesson | null;
  title: string;
  dueDate: Date | null;
  isActive: boolean;

  SubmissionAnswer: ISSubmissionAnswer[] | null;
  SubmissionModule: ISSubmissionModule[] | null;
  SubmissionStudentSign: ISSubmissionStudentSign[] | null;
}