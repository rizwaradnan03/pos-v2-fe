import { JwtPayload } from "jwt-decode";
import { ISUser } from "./api/user-api-interface";
import { ISCourse } from "./api/course-api-interface";
import { ISClassCourse } from "./api/class-course-api-interface";

export interface IToken extends JwtPayload {
    role: "student" | "teacher"
}

export interface ITeacherToken extends ISUser {
    courses: ISCourse
}

export interface IStudentToken extends ISUser {
    courses: ISClassCourse
}