import { IDate } from "../date-interface";
import { ISClass } from "./class-api-interface";
import { ISCourseEdition } from "./course-edition-api-interface";

export interface ISClassLevel extends IDate {
    id: string;
    title: string;
  
    Class: ISClass[] | null;
    CourseEdition: ISCourseEdition[] | null;
  }
  