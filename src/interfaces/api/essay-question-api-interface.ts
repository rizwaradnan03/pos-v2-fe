import { IDate } from "../date-interface";
import { ISEssay } from "./essay-api-interface";
import { ISEssayQuestionModule } from "./essay-question-module-api-interface";
import { ISEssayStudentAnswer } from "./essay-student-answer-api-interface";

export interface ISEssayQuestion extends IDate {
  id: string;
  essayId: string;
  question: string;
  answer: string;
  Essay: ISEssay | null;

  EssayStudentAnswer: ISEssayStudentAnswer[] | null;
  EssayQuestionModule: ISEssayQuestionModule[] | null;
}
