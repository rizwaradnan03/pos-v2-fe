export interface createAttendanceDto {
    title: string;
    lessonId: string;
    isActive: boolean;
    startedAt: string;
    endedAt: string;
}

export interface updateAttendanceDto {
    title: string;
    lessonId: string;
    isActive: boolean;
    startedAt: string;
    endedAt: string;
}