import { IDate } from "../date-interface";

export interface ISCompanySetup extends IDate {
  id: string
  name: string;
  logo: string;
  address: string;
  countToGraduate: number;
  branch: "MAIN" | "BRANCH"
  latitude: string;
  longitude: string;
}