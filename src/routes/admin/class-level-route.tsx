import AdminClassLevel from "@/pages/admin/class-level/class-level"
import { Route, Routes } from "react-router-dom"

export const ClassLevelRoute = () => {
  return (
    <Route path="class-level/*" element={
        <Routes>
            <Route index element={<AdminClassLevel />} />
        </Routes>
    } />
  )
}