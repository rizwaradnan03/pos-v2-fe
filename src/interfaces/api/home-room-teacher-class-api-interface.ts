import { IDate } from "../date-interface";
import { ISClass } from "./class-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISHomeRoomTeacherClass extends IDate {
  id: string;
  classId: string;
  teacherId: string;
  isActive: boolean;
  Class?: ISClass | null;
  User?: ISUser | null;
}