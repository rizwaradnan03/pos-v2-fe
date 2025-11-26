import TeacherQuizStudent from "@/pages/teacher/class/lesson/learning/quiz/quiz"
import { TeacherQuizManage } from "@/pages/teacher/class/lesson/learning/quiz/quiz-manage"
import { Route, Routes } from "react-router-dom"

const QuizRoute = () => {
  return (
    <Route
      path="quiz/:quizId/*"
      element={
        <Routes>
          <Route index element={<TeacherQuizStudent />} />
            <Route path="manage-questions" element={<TeacherQuizManage />} /> 
        </Routes>
      }
    />
  )
}

export default QuizRoute