import { z } from "zod";

export const createClassSchema = z.object({
  name: z
    .string({ required_error: "Nama dibutuhkan" })
    .min(1, "Nama dibutuhkan"),
  academicYearId: z
    .string({ required_error: "Tahun ajaran dibutuhkan" })
    .min(1, "Tahun ajaran dibutuhkan"),
  companySetupId: z
    .string({ required_error: "Departemen dibutuhkan" })
    .min(1, "Departemen dibutuhkan"),
  classLevelId: z
    .string({ required_error: "Tingkatan kelas dibutuhkan" })
    .min(1, "Tingkatan kelas dibutuhkan"),
  isActive: z.boolean({ required_error: "Aktif dibutuhkan" }),
});

export type CreateClassSchemaType = z.infer<typeof createClassSchema>;

export const updateClassSchema = z.object({
  name: z
    .string({ required_error: "Nama dibutuhkan" })
    .min(1, "Nama dibutuhkan"),
  academicYearId: z
    .string({ required_error: "Tahun ajaran dibutuhkan" })
    .min(1, "Tahun ajaran dibutuhkan"),
    companySetupId: z
    .string({ required_error: "Departemen dibutuhkan" })
    .min(1, "Departemen dibutuhkan"),
  classLevelId: z
    .string({ required_error: "Tingkatan kelas dibutuhkan" })
    .min(1, "Tingkatan kelas dibutuhkan"),
  isActive: z.boolean({ required_error: "Aktif dibutuhkan" }),
});

export type UpdateClassSchemaType = z.infer<typeof updateClassSchema>;
