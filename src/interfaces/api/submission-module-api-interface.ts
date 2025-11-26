import { IDate } from "../date-interface";
import { ISSubmission } from "./submission-api-interface";

export interface ISSubmissionModule extends IDate {
  id: string;
  name: string;
  submissionId: string;
  file: string;

  Submission: ISSubmission | null;
}
