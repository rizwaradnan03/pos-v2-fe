import { IPSQuizzes } from "./provider-state-interface";
import { ISCourse } from "./api/course-api-interface"; 
import Peer from "peerjs"

export interface IAppContext {
    title: string;
    setTitle: (title: string) => void;
}

export interface ICourseContext {
    selectedCourse: ISCourse;
    setSelectedCourseHandler: (selectedCourse: ISCourse) => void;
    courses: ISCourse[];
    setCourses: (courses: ISCourse[]) => void;
}

export interface IQuizContext {
    pushQuiz: (value: IPSQuizzes) => void;
}

export interface IRoomContext {
    websocket: any;
    roomId: string | null;
    setRoomId: (value: string) => void;
    me: React.MutableRefObject<Peer | null>
    createRoom: () => void;
    joinRoom: (roomCode: string, name: string) => void;
    stream: MediaStream | null;
    setStream: (value: MediaStream) => void;
    peers: {peerId: string, name: string, stream: MediaStream | null}[];
    setPeers: (value: {peerId: string, name: string, stream: MediaStream}[]) => void;
}

export interface ILessonContext {
    lessonId: string | null;
    setLessonId: (value: string) => void;
}

export interface IBreadCrumbContext {
    lists: {title: string, url: string}[];
    setLists: (value: {title: string, url: string}[]) => void
}