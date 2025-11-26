import { IDate } from "../date-interface";

export interface ISCbtBatch extends IDate {
    id: string;
    name: string;
    cbtId: string;
    startedAt: Date
    endedAt: Date
}