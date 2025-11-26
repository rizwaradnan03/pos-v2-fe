import { FileModuleInterface } from "../file-interface";

export interface manageLessonDto {
  id: string;
  title: string;
  classCourseId: string;
  type: "CREATE" | "UPDATE"

  LessonModule: FileModuleInterface[]
}