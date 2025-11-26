import { IDate } from "../date-interface";
import { ISLesson } from "./lesson-api-interface";

export interface ISLessonModule extends IDate {
  id: string;
  name: string;
  lessonId: string;
  file: string;
  Lesson: ISLesson | null;
}