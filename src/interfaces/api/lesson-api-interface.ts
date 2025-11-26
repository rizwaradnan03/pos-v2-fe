import { IDate } from "../date-interface";
import { ISAttendance } from "./attendance-api-interface";
import { ISClassCourse } from "./class-course-api-interface";
import { ISEssay } from "./essay-api-interface";
import { ISLessonModule } from "./lesson-module-api-interface";
import { ISQuiz } from "./quiz-api-interface";
import { ISSubmission } from "./submission-api-interface";

export interface ISLesson extends IDate {
  id: string;
  classCourseId: string;
  title: string | null;
  ClassCourse: ISClassCourse | null;

  Submission: ISSubmission[] | null;
  Quiz: ISQuiz[] | null;
  Essay: ISEssay[] | null;
  LessonModule: ISLessonModule[] | null;
  Attendance: ISAttendance[] | null;
}