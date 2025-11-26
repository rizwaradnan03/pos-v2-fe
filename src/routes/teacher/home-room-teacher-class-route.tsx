import { DetailHomeRoomTeacher } from "@/pages/teacher/home-room-teacher-class/detail"
import { HomeRoomTeacherClass } from "@/pages/teacher/home-room-teacher-class/home-room-teacher-class"
import { Route, Routes } from "react-router-dom"

const HomeRoomTeacherClassRoute = () => {
    return (
        <Route
            path="home-room-teacher-class/*"
            element={
                <Routes>
                    <Route index element={<HomeRoomTeacherClass />} />
                    <Route path=":homeRoomTeacherId" element={<DetailHomeRoomTeacher />} />
                </Routes>
            }
        />
    )
}

export default HomeRoomTeacherClassRoute