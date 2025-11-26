import { ISAttendanceStudent } from "./attendance-student-api-interface";
import { ISEssayStudentSign } from "./essay-student-sign-api-interface";
import { ISQuizStudentSign } from "./quiz-student-sign-api-interface";
import { ISSubmissionStudentSign } from "./submission-student-sign-api-interface";

export interface ISDashboardStudent {
    attendanceStudent: ISAttendanceStudent[];
    submissionStudentSign: ISSubmissionStudentSign[];
    essayStudentSign: ISEssayStudentSign[];
    quizStudentSign: ISQuizStudentSign[];
}