import { IDate } from "../date-interface";
import { ISSubmissionAnswer } from "./submission-answer-api-interface";

export interface ISSubmissionAnswerModule extends IDate {
  id: string;
  name: string
  submissionAnswerId: string;
  file: string;

  SubmissionAnswer: ISSubmissionAnswer | null;
}