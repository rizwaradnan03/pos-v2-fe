import ProtectedRoute from "@/components/protected-route";
import TeacherLearning from "@/pages/teacher/class/lesson/learning/learning";
import CourseProvider from "@/providers/contexts/course-provider";
import SynchronizeCourseProvider from "@/providers/synchronize-course-provider";
import { Route, Routes } from "react-router-dom";
import SubmissionRoute from "./submission-route";
import QuizRoute from "./quiz-route";
import EssayRoute from "./essay-route";
import AppLayout from "@/components/layouts/app-layout";
import { TeacherAccount } from "@/pages/teacher/account";
import TeacherClassLesson from "@/pages/teacher/class/lesson/Lesson";
import TeacherDashboard from "@/pages/teacher/dashboard/Dashboard";
import TeacherClass from "@/pages/teacher/class/Class";
import { TeacherMeeting } from "@/pages/teacher/class/lesson/meeting/meeting";
import { CbtRoute } from "./cbt/cbt-route";
import { BreadCrumbProvider } from "@/providers/contexts/breadcrumb-provider";
import HomeRoomTeacherClassRoute from "./home-room-teacher-class-route";

const TeacherRoute = () => {
  return (
    <Route
      path="/teacher/*"
      element={
        <BreadCrumbProvider>
          <ProtectedRoute role="TEACHER">
            <CourseProvider>
              <AppLayout role="TEACHER">
                <SynchronizeCourseProvider>
                  <Routes>
                    <Route path="dashboard" element={<TeacherDashboard />} />
                    <Route
                      path="/class/*"
                      element={
                        <Routes>
                          <Route index element={<TeacherClass />} />

                          <Route
                            path="course/:courseId/class-course/:classCourseId/*"
                            element={
                              <Routes>
                                <Route index element={<TeacherClassLesson />} />
                                <Route
                                  path="lesson/:lessonId/learning/*"
                                  element={
                                    <Routes>
                                      <Route
                                        index
                                        element={<TeacherLearning />}
                                      />
                                      <Route path="meeting" element={<TeacherMeeting />} />
                                      {SubmissionRoute()}
                                      {QuizRoute()}
                                      {EssayRoute()}
                                    </Routes>
                                  }
                                />
                              </Routes>
                            }
                          />
                          {/* <Route path="*" element={<NotFound />} /> */}
                        </Routes>
                      }
                    />
                    {CbtRoute()}
                    {HomeRoomTeacherClassRoute()}
                    <Route path="account" element={<TeacherAccount />} />
                    {/* <Route path="*" element={<NotFound />} /> */}
                  </Routes>
                </SynchronizeCourseProvider>
              </AppLayout>
            </CourseProvider>
          </ProtectedRoute>
        </BreadCrumbProvider>
      }
    />
  );
};

export default TeacherRoute;
