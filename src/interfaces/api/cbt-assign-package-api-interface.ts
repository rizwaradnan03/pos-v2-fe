import { IDate } from "../date-interface";
import { ISCbtBatch } from "./cbt-batch-api-interface";
import { ISCbtPackage } from "./cbt-package-api-interface";
import { ISCbtStudentSign } from "./cbt-student-sign-api-interface";

export interface ISCbtAssignPackage extends IDate {
    id: string;
    cbtBatchId: string;
    cbtPackageId: string;

    CbtBatch?: ISCbtBatch;
    CbtPackage?: ISCbtPackage;
    CbtStudentSign?: ISCbtStudentSign[];
}