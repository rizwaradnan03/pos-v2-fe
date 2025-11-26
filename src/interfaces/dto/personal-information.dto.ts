import { z } from "zod"

export const personalInformationSchema = z.object({
  nis: z
    .string()
    .min(10, { message: "NIS harus terdiri dari 10 digit" })
    .max(10, { message: "NIS harus terdiri dari 10 digit" })
    .regex(/^\d+$/, { message: "NIS hanya boleh angka" }),
})

export type PersonalInformationSchemaType = z.infer<typeof personalInformationSchema>
