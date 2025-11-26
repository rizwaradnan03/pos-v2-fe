export interface IJwtToken {
  id: string;
  username: string;
  password: string;
  role: "STUDENT" | "ADMIN" | "TEACHER" | "SUPER_ADMIN";
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  mobileToken: string;
  iat: number;
  exp: number;
}