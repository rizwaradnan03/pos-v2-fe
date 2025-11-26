import { z } from "zod";

export const createCompanySetup = z.object({
  name: z
    .string({ required_error: "Nama dibutuhkan" })
    .min(1, "Nama dibutuhkan"),
  address: z
    .string({ required_error: "Alamat dibutuhkan" })
    .min(1, "Alamat dibutuhkan"),
  logo: z.string(),
  latitude: z
    .string({ required_error: "Latitude dibutuhkan" })
    .min(1, "Latitude dibutuhkan"),
  longitude: z
    .string({ required_error: "Longitude dibutuhkan" })
    .min(1, "Longitude dibutuhkan"),
  branch: z
    .string({ required_error: "Branch dibutuhkan" })
    .min(1, "Branch dibutuhkan"),
  countToGraduate: z
    .number({ required_error: "Jumlah Batas Lulus dibutuhkan" })
    .min(1, "Jumlah Batas Lulus dibutuhkan"),
});

export type CreateCompanySetupSchemaType = z.infer<typeof createCompanySetup>;

export const updateCompanySetup = z.object({
  name: z
    .string({ required_error: "Nama dibutuhkan" })
    .min(1, "Nama dibutuhkan"),
  address: z
    .string({ required_error: "Alamat dibutuhkan" })
    .min(1, "Alamat dibutuhkan"),
  logo: z.string(),
  latitude: z
    .string({ required_error: "Latitude dibutuhkan" })
    .min(1, "Latitude dibutuhkan"),
  longitude: z
    .string({ required_error: "Longitude dibutuhkan" })
    .min(1, "Longitude dibutuhkan"),
  branch: z
    .string({ required_error: "Branch dibutuhkan" })
    .min(1, "Branch dibutuhkan"),
  countToGraduate: z
    .number({ required_error: "Jumlah Batas Lulus dibutuhkan" })
    .min(1, "Jumlah Batas Lulus dibutuhkan"),
});

export type UpdateCompanySetupSchemaType = z.infer<typeof updateCompanySetup>;
