import { StudentAttendanceGate } from "@/pages/student/class/lesson/learning/attendance/gate";
import { Route, Routes } from "react-router-dom";

const AttendanceRoute = () => {
  return (
    <Route
      path="attendance/:attendanceStudentId/gate/*"
      element={
        <Routes>
          <Route index element={<StudentAttendanceGate />} />
        </Routes>
      }
    />
  );
};

export default AttendanceRoute;
