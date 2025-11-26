import { TeacherCbtEssayManage } from "@/pages/teacher/cbt/cbt-package/essay/manage"
import { Route, Routes } from "react-router-dom"

export const CbtEssayRoute = () => {
  return (
    <Route path="cbt-essay/:cbtEssayId/*" element={
        <Routes>
            <Route index element={<TeacherCbtEssayManage />} />
        </Routes>
    } />
  )
}