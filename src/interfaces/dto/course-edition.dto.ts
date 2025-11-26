import { z } from "zod";

export const courseEditionSchema = z.object({
  courseId: z
    .string({ required_error: "Mata pelajaran dibutuhkan" })
    .min(1, "Mata pelajaran dibutuhkan"),
  academicYearId: z
    .string({ required_error: "Tahun ajaran dibutuhkan" })
    .min(1, "Tahun ajaran dibutuhkan"),
  classLevelId: z
    .string({ required_error: "Tingkatan kelas dibutuhkan" })
    .min(1, "Tingkatan kelas dibutuhkan"),
});

export type CourseEditionSchemaType = z.infer<typeof courseEditionSchema>;

export interface manageCourseDition {
  id: string;
  course: string;
  isUse: boolean;
  teacherId: string | null;
}

export interface manageCourseEditionAsAdminDto {
  id: string;
  course: string;
  isUse: boolean;
}