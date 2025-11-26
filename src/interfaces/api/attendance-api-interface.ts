import { IDate } from "../date-interface";
import { ISAttendanceStudent } from "./attendance-student-api-interface";
import { ISLesson } from "./lesson-api-interface";

export interface ISAttendance extends IDate {
  id: string;
  title: string;
  lessonId: string;
  isActive: boolean;
  startedAt: Date;
  endedAt: Date;

  Lesson: ISLesson | null;
  AttendanceStudent: ISAttendanceStudent[] | null;
}