import { IDate } from "../date-interface";
import { ISEssayQuestion } from "./essay-question-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISEssayStudentAnswer extends IDate {
  id: string;
  isRight: "NOT_RATED" | "TRUE" | "FALSE"
  essayQuestionId: string;
  EssayQuestion: ISEssayQuestion | null;
  studentId: string;
  User: ISUser | null;
  answer: string | null;
}