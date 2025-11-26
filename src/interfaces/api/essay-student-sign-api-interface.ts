import { IDate } from "../date-interface";
import { ISEssay } from "./essay-api-interface";
import { ISEssayStudentAnswer } from "./essay-student-answer-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISEssayStudentSign extends IDate {
  id: string;
  essayId: string;
  Essay?: ISEssay | null;
  studentId: string;
  Student?: ISUser | null;
  isDone: boolean;
  score: number | null;
}

export interface ICEssayStudentSignQuizzes extends ISEssayStudentSign {
  Essay: ISEssay | null;
  // Essays: Pick<ISEssayQuestion, 'id' | 'EssayStudentAnswer' | 'question'>[]
  Essays: {
    id?: string;
    EssayStudentAnswer: ISEssayStudentAnswer;
    question: string;
  }[]
}