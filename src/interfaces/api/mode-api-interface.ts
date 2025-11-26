import { IDate } from "../date-interface";

export interface ISMode extends IDate {
    id: string;
    type: 'EXAM' | 'LEARNING'
}