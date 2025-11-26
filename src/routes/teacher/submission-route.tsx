import TeacherSubmissionStudent from "@/pages/teacher/class/lesson/learning/submission/submission";
import TeacherSubmissionStudentScore from "@/pages/teacher/class/lesson/learning/submission/student-submission";
import { Route, Routes } from "react-router-dom";

const SubmissionRoute = () => {
  return (
    <Route
      path="submission/:submissionId/*"
      element={
        <Routes>
          <Route index element={<TeacherSubmissionStudent />} />
          <Route
            path="submission-answer/:submissionAnswerId"
            element={<TeacherSubmissionStudentScore />}
          />
        </Routes>
      }
    />
  );
};

export default SubmissionRoute;
