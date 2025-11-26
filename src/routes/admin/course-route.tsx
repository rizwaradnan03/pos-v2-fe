import AdminCourse from "@/pages/admin/course/course"
import AdminCourseAcademicYear from "@/pages/admin/course/course-academic-year"
import AdminCourseClassByAcademicYear from "@/pages/admin/course/course-class-by-academic-year"
import AdminCourseEdition from "@/pages/admin/course/course-edition/course-edition"
import { Route, Routes } from "react-router-dom"

export const CourseRoute = () => {
  return (
    <Route path="course/*" element={
        <Routes>
            <Route index element={<AdminCourse />} />
            <Route path="academic-year/*" element={
              <Routes>
                <Route index element={<AdminCourseAcademicYear />} />
                <Route path=":academicYearId/class-level/*" element={
                  <Routes>
                    <Route index element={<AdminCourseClassByAcademicYear />} />
                    <Route path=":classLevelId/course-edition/*" element={
                      <Routes>
                        <Route index element={<AdminCourseEdition />} />
                      </Routes>
                    } />
                  </Routes>
                } />
              </Routes>
            } />
        </Routes>
    } />
  )
}