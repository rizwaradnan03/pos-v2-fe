import { IDate } from "../date-interface";
import { ISSubmissionAnswer } from "./submission-answer-api-interface";
import { ISSubmission } from "./submission-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISSubmissionStudentSign extends IDate {
  id: string;
  submissionId: string;
  Submission: ISSubmission | null;
  studentId: string;
  Student: ISUser | null;
  isDone: boolean;

  SubmissionAnswer: ISSubmissionAnswer | null;
}