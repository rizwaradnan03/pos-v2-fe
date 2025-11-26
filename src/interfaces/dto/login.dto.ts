import { z } from "zod"

export const loginSchema = z.object({
username: z
  .string({ required_error: "Username dibutuhkan" })
  .min(1, "Username dibutuhkan"),
password: z
  .string({ required_error: "Password dibutuhkan" })
  .min(1, "Password dibutuhkan"),
})

export type LoginSchemaType = z.infer<typeof loginSchema>
