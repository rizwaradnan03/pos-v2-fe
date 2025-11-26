import AdminClass from "@/pages/admin/class/class"
import AdminCourseClassByAcademicYear from "@/pages/admin/course/course-class-by-academic-year"
import AdminCourseEdition from "@/pages/admin/course/course-edition/course-edition"
import { AdminAcademicYearForManagement } from "@/pages/admin/management/academic-year"
import { AdminManagementDepartmentChoice } from "@/pages/admin/management/departemen-choice"
import { Route, Routes } from "react-router-dom"
import { CbtRoute } from "./cbt/cbt-route"

export const ManagementRoute = () => {
    return (
        <Route path="management/*" element={
            <Routes>
                <Route index element={<AdminManagementDepartmentChoice />} />
                <Route path=":companySetupId/academic-year/*" element={
                    <Routes>
                        <Route index element={<AdminAcademicYearForManagement />} />
                        <Route path=":academicYearId/*" element={
                            <Routes>
                                <Route path="course/class-level/*" element={
                                    <Routes>
                                        <Route index element={<AdminCourseClassByAcademicYear />} />
                                        <Route path=":classLevelId/course-edition" element={<AdminCourseEdition />} />
                                    </Routes>
                                } />

                                <Route path="class" element={<AdminClass />} />
                                {CbtRoute()}
                            </Routes>
                        } />
                    </Routes>
                } />
            </Routes>
        } />
    )
}