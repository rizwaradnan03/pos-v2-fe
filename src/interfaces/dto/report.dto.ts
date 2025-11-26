export interface reportDto {
    courseId: string;
    classId?: string;

    options: {name: "lesson" | "chat" | "cbt"}[]
}