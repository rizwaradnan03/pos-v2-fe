import { IQuizContext } from "@/interfaces/context-interface";
import { createContext } from "react";

export const QuizContext = createContext<IQuizContext | undefined>(undefined)