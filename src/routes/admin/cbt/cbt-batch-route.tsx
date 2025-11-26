import { AdminCbtBatch } from "@/pages/admin/cbt/batch/cbt-batch";
import { CbtBatchManage } from "@/pages/admin/cbt/batch/manage";
import { AdminManageCbtStudentSign } from "@/pages/admin/cbt/batch/manage-student-sign";
import { Route, Routes } from "react-router-dom";

export const CbtBatchRoute = () => {
  return (
    <Route
      path="cbt-batch/*"
      element={
        <Routes>
          <Route index element={<AdminCbtBatch />} />
          <Route
            path=":cbtBatchId/*"
            element={
              <Routes>
                {/* <Route path="manage" element={<CbtBatchManage />} /> */}
                <Route
                  path="manage/*"
                  element={
                    <Routes>
                      <Route index element={<CbtBatchManage />} />
                      <Route
                        path="cbt-assign-package/:cbtAssignPackageId/manage-student-sign/*"
                        element={<AdminManageCbtStudentSign />}
                      />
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
