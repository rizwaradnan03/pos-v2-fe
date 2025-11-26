import { IDate } from "../date-interface";
import { ISEssayQuestion } from "./essay-question-api-interface";

export interface ISEssayQuestionModule extends IDate {
  id: string;
  name: string;
  essayQuestionId: string;
  file: string;
  EssayQuestion?: ISEssayQuestion;
}