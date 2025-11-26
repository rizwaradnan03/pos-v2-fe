import { IDate } from "../date-interface";
import { ISAcademicYear } from "./academic-year-api-interface";
import { ISClassCourse } from "./class-course-api-interface";
import { ISClassLevel } from "./class-level-api-interface";
import { ISClassStudent } from "./class-student-api-interface";
import { ISHomeRoomTeacherClass } from "./home-room-teacher-class-api-interface";

export interface ISClass extends IDate {
  id: string;
  name: string;
  isActive: boolean;
  academicYearId: string;
  classLevelId: string;
  AcademicYear: ISAcademicYear | null;
  ClassLevel: ISClassLevel | null;

  ClassCourse: ISClassCourse[] | null;
  ClassStudent: ISClassStudent[] | null;
  HomeRoomTeacherClass: ISHomeRoomTeacherClass[] | null;
}