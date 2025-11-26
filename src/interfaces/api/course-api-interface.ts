import { IDate } from "../date-interface";
import { ISCourseEdition } from "./course-edition-api-interface";

export interface ISCourse extends IDate {
  id: string;
  name: string;
  isActive: boolean;

  CourseEdition: ISCourseEdition[] | null;
}