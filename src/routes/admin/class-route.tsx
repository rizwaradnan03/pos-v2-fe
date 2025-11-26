import AdminClass from "@/pages/admin/class/class"
import AdminClassAcademicYear from "@/pages/admin/class/class-academic-year"
import { Route, Routes } from "react-router-dom"

export const ClassRoute = () => {
  return (
    <Route path="class/*" element={
        <Routes>
            <Route index element={<AdminClassAcademicYear />} />
            <Route path="academic-year/:academicYearId/class/*" element={
              <Routes>
                <Route index element={<AdminClass />} />
              </Routes>
            } />
        </Routes>
    } />
  )
}