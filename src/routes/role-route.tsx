import { IJwtToken } from "@/interfaces/jwt-interface";
import { jwtGetDecodedAccessToken } from "@/lib/jwt";
import { useEffect, useState } from "react";
import { AdminRoute } from "./admin/admin-route";
import TeacherRoute from "./teacher/teacher-route";
import StudentRoute from "./student/student-route";
import { BreadCrumbProvider } from "@/providers/contexts/breadcrumb-provider";

export const RoleRoute = () => {
  const [decodedToken, setDecodedToken] = useState<IJwtToken | undefined>(
    undefined
  );

  useEffect(() => {
    setDecodedToken(jwtGetDecodedAccessToken);
  }, []);

  return (
    <>
      <BreadCrumbProvider>
        {decodedToken &&
          (decodedToken.role == "ADMIN"
            ? AdminRoute()
            : decodedToken?.role == "TEACHER"
              ? TeacherRoute()
              : decodedToken?.role == "STUDENT"
                ? StudentRoute()
                : null)}
      </BreadCrumbProvider>
    </>
  );
};
