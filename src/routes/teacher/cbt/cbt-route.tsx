import { Route, Routes } from "react-router-dom";
import { TeacherCbt } from "@/pages/teacher/cbt/cbt";
import { CbtBatchRoute } from "./cbt-batch-route";
import { TeacherCbtOption } from "@/pages/teacher/cbt/option";
import { CbtPackageRoute } from "./cbt-package-route";

export const CbtRoute = () => {
  return (
    <Route
      path="cbt/*"
      element={
        <Routes>
          <Route index element={<TeacherCbt />} />

          <Route
            path=":cbtId/*"
            element={
              <Routes>
                <Route
                  path="option/*"
                  element={
                  <Routes>
                    <Route index element={<TeacherCbtOption />} />
                    {CbtBatchRoute()}
                    {CbtPackageRoute()}
                  </Routes>}
                />
              </Routes>
            }
          />
        </Routes>
      }
    />
  );
};
