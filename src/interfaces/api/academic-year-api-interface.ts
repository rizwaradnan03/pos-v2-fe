import { IDate } from "../date-interface";
import { ISClass } from "./class-api-interface";
import { ISCourseEdition } from "./course-edition-api-interface";

export interface ISAcademicYear extends IDate {
  id: string;
  title: string;
  startedAt: Date;
  endedAt: Date;
  isActive: boolean;

  Class: ISClass[] | null;
  CourseEdition: ISCourseEdition[] | null;
}
