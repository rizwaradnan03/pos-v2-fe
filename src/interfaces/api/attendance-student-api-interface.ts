import { IDate } from "../date-interface";
import { ISAttendance } from "./attendance-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISAttendanceStudent extends IDate {
  id: string;
  reason?: string | null
  attendanceId: string;
  studentId: string;
  isPresent: boolean;
  Attendance: ISAttendance | null;
  Student: ISUser | null;
}