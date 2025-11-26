import AppLayout from "@/components/layouts/app-layout";
import ProtectedRoute from "@/components/protected-route";
import { AdminDashboard } from "@/pages/admin/dashboard";
import { Route, Routes } from "react-router-dom";
import { AccountRoute } from "./account-route";
import { AcademicYearRoute } from "./academic-year-route";
import { ClassLevelRoute } from "./class-level-route";
import { CourseRoute } from "./course-route";
import { ClassRoute } from "./class-route";
import { ManagementRoute } from "./management-route";
import { CbtRoute } from "./cbt/cbt-route";
import { CompanySetup } from "./company-setup-route";
import { BreadCrumbProvider } from "@/providers/contexts/breadcrumb-provider";

export const AdminRoute = () => {
  return (
    <Route
      path="/admin/*"
      element={
        <BreadCrumbProvider>
          <ProtectedRoute role="ADMIN">
            <AppLayout role="ADMIN">
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                {ClassLevelRoute()}
                {AcademicYearRoute()}
                {AccountRoute()}
                {CourseRoute()}
                {ClassRoute()}
                {ManagementRoute()}
                {CompanySetup()}
                {/* {CbtRoute()} */}
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        </BreadCrumbProvider>
      }
    />
  );
};
