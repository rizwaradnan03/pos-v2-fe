import { z } from "zod"

export const createClassLevelSchema = z.object({
  title: z
    .string({ required_error: "Judul dibutuhkan" })
    .min(1, "Judul dibutuhkan"),
})

export type CreateClassLevelSchemaType = z.infer<typeof createClassLevelSchema>

export const updateClassLevelSchema = z.object({
  title: z
    .string({ required_error: "Judul dibutuhkan" })
    .min(1, "Judul dibutuhkan"),
})

export type UpdateClassLevelSchemaType = z.infer<typeof updateClassLevelSchema>
