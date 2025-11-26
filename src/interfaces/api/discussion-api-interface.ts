import { IDate } from "../date-interface";
import { ISUser } from "./user-api-interface";

export interface ISDiscussion extends IDate {
    id: string;
    lessonId: string;
    senderId: string;
    text: string;
    isActive: boolean;
    
    Sender: ISUser;
}