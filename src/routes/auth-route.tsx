import { ForgotPassword } from "@/pages/auth/forgot-password";
import SignIn from "@/pages/auth/sign-in";
import StudentSignUp from "@/pages/auth/sign-up/student";
import { Route } from "react-router-dom";

const AuthRoute = () => {

  return (
    <>
      <Route path="/auth/*">
        <Route path="sign-in" element={<SignIn />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="sign-up" element={<StudentSignUp />} />
      </Route>
    </>
  );
};

export default AuthRoute;
