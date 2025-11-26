import { jwtGetDecodedAccessToken, jwtGetAccessToken } from "@/lib/jwt";
import { TReactNode } from "@/types/htmlType";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

const ProtectedRoute = ({
  children,
  role,
}: {
  children: TReactNode;
  role: "TEACHER" | "STUDENT" | "ADMIN";
}) => {

  const accessToken = jwtGetAccessToken();
  const decodedToken = jwtGetDecodedAccessToken();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let isAuthenticated = true

    let redirectUrl = "";
    if (!accessToken || !decodedToken) {
      redirectUrl = "/auth/sign-in";
      navigate(redirectUrl);

      isAuthenticated = false
    }

    if(isAuthenticated){
      if (role != decodedToken?.role) {
        toast.error(`Anda tidak memiliki akses ke ${role} panel!`);
        navigate(`/${decodedToken?.role.toLowerCase()}/dashboard`);
      }
    }

  }, [location]);

  return children;
};

export default ProtectedRoute;
