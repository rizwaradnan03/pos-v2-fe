import StudentEssay from "@/pages/student/class/lesson/learning/essay/essay";
import { StudentEssayGate } from "@/pages/student/class/lesson/learning/essay/gate";
import { Route, Routes } from "react-router-dom";

const EssayRoute = () => {
  return (
    <Route
      path="essay/:essayStudentSignId/gate/*"
      element={
        <Routes>
          <Route index element={<StudentEssayGate />} />
          <Route path="sign" element={<StudentEssay />} />
        </Routes>
      }
    />
  );
};

export default EssayRoute;
