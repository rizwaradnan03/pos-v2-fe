import { IDate } from "../date-interface";
import { RoleEnum } from "../enums/role.enum";
import { UserStatusEnum } from "../enums/user-status.enum";
import { ISClassStudent } from "./class-student-api-interface";
import { ISPersonalInformation } from "./personal-information-api-interface";

export interface ISUser extends IDate {
  id: string;
  username: string;
  mobileToken: string;
  status: UserStatusEnum | null;
  PersonalInformation?: ISPersonalInformation;
  role: RoleEnum;

  ClassStudent?: ISClassStudent[] | null
}
