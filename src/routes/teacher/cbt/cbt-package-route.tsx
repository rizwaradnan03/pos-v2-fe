import { TeacherCbtPackage } from "@/pages/teacher/cbt/cbt-package/cbt-package";
import { Route, Routes } from "react-router-dom";
import { CbtQuizRoute } from "./cbt-quiz-route";
import { CbtEssayRoute } from "./cbt-essay-route";

export const CbtPackageRoute = () => {
  return (
    <Route
      path="cbt-package/*"
      element={
        <Routes>
          <Route index element={<TeacherCbtPackage />} />
          <Route
            path=":cbtPackageId/*"
            element={
              <Routes>
                {CbtQuizRoute()}
                {CbtEssayRoute()}
              </Routes>
            }
          />
        </Routes>
      }
    />
  );
};
