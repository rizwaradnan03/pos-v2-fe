import { TeacherCbtQuizManage } from "@/pages/teacher/cbt/cbt-package/quiz/manage"
import { Route, Routes } from "react-router-dom"

export const CbtQuizRoute = () => {
  return (
    <Route path="cbt-quiz/:cbtQuizId/*" element={
        <Routes>
            <Route index element={<TeacherCbtQuizManage />} />
        </Routes>
    } />
  )
}