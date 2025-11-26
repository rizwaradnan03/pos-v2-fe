import { IDate } from "../date-interface";
import { ISAcademicYear } from "./academic-year-api-interface";
import { ISClassCourse } from "./class-course-api-interface";
import { ISClassLevel } from "./class-level-api-interface";
import { ISCompanySetup } from "./company-setup-api-interface";
import { ISCourse } from "./course-api-interface";

export interface ISCourseEdition extends IDate {
  id: string;
  courseId: string;
  academicYearId: string;
  classLevelId: string;
  companySetupId: string;
  Course: ISCourse | null;

  AcademicYear: ISAcademicYear | null;
  ClassLevel: ISClassLevel | null;
  CompanySetup: ISCompanySetup | null;

  ClassCourse: ISClassCourse[] | null;
}