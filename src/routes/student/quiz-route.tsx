import StudentQuiz from "@/pages/student/class/lesson/learning/quiz/quiz";
import { StudentQuizGate } from "@/pages/student/class/lesson/learning/quiz/gate";
import { Route, Routes } from "react-router-dom";

const QuizRoute = () => {
  return (
    <Route
      path="quiz/:quizStudentSignId/gate/*"
      element={
        <Routes>
          <Route index element={<StudentQuizGate />} />
          <Route path="sign" element={<StudentQuiz />} />
        </Routes>
      }
    />
  );
};

export default QuizRoute;
