import { IDate } from "../date-interface";
import { ISClass } from "./class-api-interface";
import { ISCourseEdition } from "./course-edition-api-interface";
import { ISLesson } from "./lesson-api-interface";
import { ISTeacherTakeClassCourse } from "./teacher-take-class-course-api-interface";

export interface ISClassCourse extends IDate {
  id: string;
  classId: string;
  courseEditionId: string;
  Class: ISClass | null;
  CourseEdition: ISCourseEdition | null;

  Lesson: ISLesson[] | null;
  TeacherTakeClassCourse: ISTeacherTakeClassCourse[] | null;
}