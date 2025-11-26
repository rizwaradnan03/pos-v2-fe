import { ICourseContext } from "@/interfaces/context-interface";
import { createContext } from "react";

export const CourseContext = createContext<ICourseContext | undefined>(undefined)