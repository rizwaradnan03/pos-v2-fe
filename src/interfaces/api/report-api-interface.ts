export interface IReport {
  totalClass: number;
  totalStudent: number;
  totalLesson: number;
  totalAttendance: number;
  totalSubmission: number;
  totalQuiz: number;
  totalEssay: number;
  totalLessonModule: number;
  summaryOfAttendance: {
    name: string;
    level: string;
    average: number;
    students: number;
  }[];
  students: {
    id: string;
    username: string;
    level: string;
    className: string;
    countOfAttendedAttendance: number;
    countOfTotalAttendance: number;
    countOfDoneSubmission: number;
    countOfTotalSubmission: number;
    countOfDoneQuiz: number;
    countOfTotalQuiz: number;
    countOfDoneEssay: number;
    countOfTotalEssay: number;
  }[];
}
