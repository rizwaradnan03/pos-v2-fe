import { z } from "zod"

export const createAcademicYearSchema = z.object({
  title: z
    .string({ required_error: "Judul dibutuhkan" })
    .min(1, "Judul dibutuhkan"),
  startedAt: z
    .date({ required_error: "Waktu mulai dibutuhkan" }),
  endedAt: z
    .date({ required_error: "Waktu selesai dibutuhkan" })
})

export type CreateAcademicYearSchemaType = z.infer<typeof createAcademicYearSchema>

export const updateAcademicYearSchema = z.object({
  title: z
    .string({ required_error: "Judul dibutuhkan" })
    .min(1, "Judul dibutuhkan"),
  startedAt: z
    .date({ required_error: "Waktu mulai dibutuhkan" }),
  endedAt: z
    .date({ required_error: "Waktu selesai dibutuhkan" })
})

export type UpdateAcademicYearSchemaType = z.infer<typeof updateAcademicYearSchema>
