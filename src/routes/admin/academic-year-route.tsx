import AcademicYear from "@/pages/admin/academic-year/academic-year"
import { Route, Routes } from "react-router-dom"

export const AcademicYearRoute = () => {
  return (
    <Route path="academic-year/*" element={
        <Routes>
            <Route index element={<AcademicYear />} />
        </Routes>
    } />
  )
}