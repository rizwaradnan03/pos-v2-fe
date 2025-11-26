import { IBreadCrumbContext } from "@/interfaces/context-interface";
import { createContext } from "react";

export const BreadCrumbContext = createContext<IBreadCrumbContext | undefined>(undefined)