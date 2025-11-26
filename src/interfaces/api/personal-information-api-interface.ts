import { IDate } from "../date-interface";
import { ISUser } from "./user-api-interface";

export interface ISPersonalInformation extends IDate {
    id: string;
    nis: string;
    name: string;
    parentName: string;
    address: string;
    gender: "L" | "P";
    isTaken: boolean;

    User?: ISUser | null
}