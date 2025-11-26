import { IDate } from "../date-interface";
import { ClassStudentEnum } from "../enums/class-student.enum";
import { ISClass } from "./class-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISClassStudent extends IDate {
  id: string;
  classId: string;
  studentId: string;
  status: ClassStudentEnum;
  Class?: ISClass | null;
  User?: ISUser | null;
  Student?: ISUser | null;
}