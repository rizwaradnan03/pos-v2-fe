import { IDate } from "../date-interface";
import { ISClassCourse } from "./class-course-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISTeacherTakeClassCourse extends IDate {
  id: string;
  teacherId: string;
  classCourseId: string;
  User: ISUser | null;
  ClassCourse: ISClassCourse | null;
}