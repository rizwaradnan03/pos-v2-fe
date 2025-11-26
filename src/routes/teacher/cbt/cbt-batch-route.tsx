import { TeacherCbtBatch } from "@/pages/teacher/cbt/cbt-batch";
import { CbtBatchManage } from "@/pages/teacher/cbt/manage";
import { Route, Routes } from "react-router-dom";

export const CbtBatchRoute = () => {
  return (
    <Route
      path="cbt-batch/*"
      element={
        <Routes>
          <Route index element={<TeacherCbtBatch />} />
          <Route
            path=":cbtBatchId/*"
            element={
              <Routes>
                <Route
                  path="manage/*"
                  element={
                    <Routes>
                      <Route index element={<CbtBatchManage />} />
                    </Routes>
                  }
                />
              </Routes>
            }
          />
        </Routes>
      }
    />
  );
};
