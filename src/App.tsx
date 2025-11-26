import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import MeetingJoin from "./pages/meeting/meeting-join";
import RoomProvider from "./providers/contexts/room-provider";
import MeetingRoom from "./pages/meeting/meeting-room";
import AuthRoute from "./routes/auth-route";
import NotFoundRoute from "./routes/not-found-route";
import StudentRoute from "./routes/student/student-route";
import TeacherRoute from "./routes/teacher/teacher-route";
import { AdminRoute } from "./routes/admin/admin-route";
import { GraduateCheck } from "./pages/graduate-check";
import { DefaultLayout } from "./components/layouts/default-layout";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/graduate-check" element={<GraduateCheck />} />

        <Route
          path="/meeting/*"
          element={
            <RoomProvider>
              <Routes>
                <Route path="join" element={<MeetingJoin />} />
                <Route path="room/:roomId" element={<MeetingRoom />} />
              </Routes>
            </RoomProvider>
          }
        />

        {StudentRoute()}
        {TeacherRoute()}
        {AdminRoute()}

        {AuthRoute()}

        {/* {RoleRoute()} */}

        {NotFoundRoute()}
      </Routes>
      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
};

export default App;
