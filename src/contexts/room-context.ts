import { IRoomContext } from "@/interfaces/context-interface";
import { createContext } from "react";

export const RoomContext = createContext<IRoomContext | undefined>(undefined)