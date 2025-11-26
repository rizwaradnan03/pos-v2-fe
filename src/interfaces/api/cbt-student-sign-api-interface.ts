import { IDate } from "../date-interface";
import { ISCbtAssignPackage } from "./cbt-assign-package-api-interface";
import { ISUser } from "./user-api-interface";

export interface ISCbtStudentSign extends IDate {
    id: string;
    isQuizDone: boolean;
    isEssayDone: boolean;
    studentId: string;
    cbtAssignPackageId: string;

    Student?: ISUser;
    CbtAssignPackage?: ISCbtAssignPackage;
}