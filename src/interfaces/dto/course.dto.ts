import { z } from "zod";

export const createCourseSchema = z.object({
  name: z
    .string({ required_error: "Nama dibutuhkan" })
    .min(1, "Nama dibutuhkan"),
  isActive: z.boolean({ required_error: "Aktif dibutuhkan" }),
});

export type CreateCourseSchemaType = z.infer<typeof createCourseSchema>;

export const updateCourseSchema = z.object({
  name: z
    .string({ required_error: "Nama dibutuhkan" })
    .min(1, "Nama dibutuhkan"),
  isActive: z.boolean({ required_error: "Aktif dibutuhkan" }),
});

export type UpdateCourseSchemaType = z.infer<typeof updateCourseSchema>;