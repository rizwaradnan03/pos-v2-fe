import AdminStudentAccountIntroduction from "@/pages/admin/account/student/admin-student-account-introduction"
import { AdminStudentAccount } from "@/pages/admin/account/student/student-account"
import AdminTeacherAccountIntroduction from "@/pages/admin/account/teacher/admin-teacher-introduction"
import { AdminTeacherAccount } from "@/pages/admin/account/teacher/teacher-account"
import { Route, Routes } from "react-router-dom"

export const AccountRoute = () => {
  return (
    <Route path="account/*" element={
      <Routes>
        <Route path="teacher/*" element={
          <Routes>
            <Route index element={<AdminTeacherAccount />} />
            <Route path="introduction" element={<AdminTeacherAccountIntroduction />} />

          </Routes>
        } />
        <Route path="student/*" element={
          <Routes>
            <Route index element={<AdminStudentAccount />} />
            <Route path="introduction" element={<AdminStudentAccountIntroduction />} />
          </Routes>
        } />
      </Routes>
    } />
  )
}