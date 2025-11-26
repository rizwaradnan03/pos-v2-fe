export interface attendanceStudentUpdateSchema {
    studentId: string;
    attendanceId: string;
    isPresent: boolean;
}

export interface attendanceStudentManageDto {
    reason: string | null
    isPresent: boolean
}