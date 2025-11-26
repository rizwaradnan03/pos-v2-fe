import { IDate } from "../date-interface";
import { ISSubmissionAnswerModule } from "./submission-answer-module-api-interface";
import { ISSubmissionStudentSign } from "./submission-student-sign-api-interface";

export interface ISSubmissionAnswer extends IDate {
  id: string;
  submissionStudentSignId: string;
  score?: number;
  feedBack: string | null;
  optionalAnswer: string | null;
  SubmissionStudentSign: ISSubmissionStudentSign | null;
  SubmissionAnswerModule: ISSubmissionAnswerModule[] | null;
}