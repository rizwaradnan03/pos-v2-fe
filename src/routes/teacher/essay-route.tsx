import { TeacherCheckEssay } from "@/pages/teacher/class/lesson/learning/essay/check"
import TeacherEssayStudent from "@/pages/teacher/class/lesson/learning/essay/essay"
import { TeacherEssayManage } from "@/pages/teacher/class/lesson/learning/essay/essay-manage"
import { Route, Routes } from "react-router-dom"

const EssayRoute = () => {
  return (
    <Route
      path="essay/:essayId/*"
      element={
        <Routes>
          <Route index element={<TeacherEssayStudent />} />
          <Route path="check/:essayStudentSignId" element={<TeacherCheckEssay />} />
          <Route path="manage-questions" element={<TeacherEssayManage />} />
        </Routes>
      }
    />
  )
}

export default EssayRoute