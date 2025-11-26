import { StudentSubmissionGate } from "@/pages/student/class/lesson/learning/submission/gate";
import { Route, Routes } from "react-router-dom";

const SubmissionRoute = () => {
  return (
    <Route
      path="submission/:submissionStudentSignId/gate/*"
      element={
        <Routes>
          <Route index element={<StudentSubmissionGate />} />
        </Routes>
      }
    />
  );
};

export default SubmissionRoute;
