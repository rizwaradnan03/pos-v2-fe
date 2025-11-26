import ProtectedRoute from "@/components/protected-route";
import StudentDashboard from "@/pages/student/dashboard/Dashboard";
import CourseProvider from "@/providers/contexts/course-provider";
import { Route, Routes } from "react-router-dom";
import StudentClass from "@/pages/student/class/class";
import StudentLesson from "@/pages/student/class/lesson/lesson";
import SynchronizeCourseProvider from "@/providers/synchronize-course-provider";
import StudentLearning from "@/pages/student/class/lesson/learning/learning";
import QuizRoute from "./quiz-route";
import EssayRoute from "./essay-route";
import AppLayout from "@/components/layouts/app-layout";
import { StudentAccount } from "@/pages/student/account";
import SubmissionRoute from "./submission";
import { StudentMeeting } from "@/pages/student/class/lesson/meeting/meeting";
import AttendanceRoute from "./attendance-route";
import { StudentCbt } from "@/pages/student/cbt/cbt";
import { StudentCbtQuiz } from "@/pages/student/cbt/quiz";
import { StudentCbtEssay } from "@/pages/student/cbt/essay";
import { BreadCrumbProvider } from "@/providers/contexts/breadcrumb-provider";

const StudentRoute = () => {
  return (
    <>
      <Route
        path="/student/*"
        element={
          <BreadCrumbProvider>
            <ProtectedRoute role="STUDENT">
              <CourseProvider>
                <AppLayout role="STUDENT">
                  <SynchronizeCourseProvider>
                    <Routes>
                      <Route path="dashboard" element={<StudentDashboard />} />

                      {/* {mode?.type == "LEARNING" ? ( */}
                      <Route
                        path="class/*"
                        element={
                          <Routes>
                            <Route index element={<StudentClass />} />

                            <Route
                              path="course/*"
                              element={
                                <Routes>
                                  <Route
                                    path=":courseId/class-course/:classCourseId/lesson/*"
                                    element={
                                      <Routes>
                                        <Route
                                          index
                                          element={<StudentLesson />}
                                        />
                                        <Route
                                          path=":lessonId/*"
                                          element={
                                            <Routes>
                                              <Route
                                                index
                                                element={<StudentLearning />}
                                              />
                                              <Route
                                                path="meeting"
                                                element={<StudentMeeting />}
                                              />

                                              {AttendanceRoute()}
                                              {QuizRoute()}
                                              {EssayRoute()}
                                              {SubmissionRoute()}

                                              {/* <Route
                                                path="*"
                                                element={<NotFoundRoute />}
                                              /> */}
                                            </Routes>
                                          }
                                        />
                                      </Routes>
                                    }
                                  />
                                </Routes>
                              }
                            />

                            {/* {NotFoundRoute()} */}
                          </Routes>
                        }
                      />
                      <Route
                        path="cbt/*"
                        element={
                          <Routes>
                            <Route index element={<StudentCbt />} />
                            <Route
                              path=":cbtStudentSignId/*"
                              element={
                                <Routes>
                                  <Route path="cbt-quiz" element={<StudentCbtQuiz />} />
                                  <Route path="cbt-essay" element={<StudentCbtEssay />} />
                                </Routes>
                              }
                            />
                          </Routes>
                        }
                      />

                      <Route path="account" element={<StudentAccount />} />
                      {/* {NotFoundRoute()} */}
                    </Routes>
                  </SynchronizeCourseProvider>
                </AppLayout>
              </CourseProvider>
            </ProtectedRoute>
          </BreadCrumbProvider>
        }
      />
    </>
  );
};

export default StudentRoute;
