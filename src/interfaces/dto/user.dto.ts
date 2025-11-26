import { z } from "zod";

export const signUpUserSchema = z
  .object({
    name: z
      .string({ required_error: "Nama dibutuhkan" })
      .min(1, "Nama dibutuhkan"),

    parentName: z.string().optional(), // optional dulu
    address: z
      .string({ required_error: "Alamat dibutuhkan" })
      .min(1, "Alamat dibutuhkan"),

    username: z
      .string({ required_error: "Username dibutuhkan" })
      .min(1, "Username dibutuhkan"),

    gender: z
      .string({ required_error: "Gender dibutuhkan" })
      .min(1, "Gender dibutuhkan"),

    nis: z
      .string()
      .regex(/^\d+$/, { message: "NIS harus berupa angka" })
      .max(10, "NIS maksimal 10 digit")
      .optional(), // optional dulu

    password: z
      .string({ required_error: "Password dibutuhkan" })
      .min(1, "Password dibutuhkan"),

    role: z
      .string({ required_error: "Role dibutuhkan" })
      .min(1, "Role dibutuhkan"),
  })
  .superRefine((data, ctx) => {
    if (data.role !== "TEACHER") {
      if (!data.parentName || data.parentName.trim() === "") {
        ctx.addIssue({
          code: "custom",
          path: ["parentName"],
          message: "Nama Orang Tua dibutuhkan",
        });
      }

      if (!data.nis || data.nis.trim() === "") {
        ctx.addIssue({
          code: "custom",
          path: ["nis"],
          message: "NIS dibutuhkan",
        });
      }
    }
  });

export type SignUpUserSchemaType = z.infer<typeof signUpUserSchema>;
