import { z } from "zod";
import { FileModuleInterface } from "../file-interface";

export interface submissionAnswerCreateSchema {
    submissionStudentSignId: string;
}

export const submissionAnswerUpdateSchema = z.object({
    score: z.coerce.number({invalid_type_error: "Nilai harus berupa angka",required_error: "Nilai dibutuhkan"}).min(0, "Nilai dibutuhkan"),
    feedBack: z.string().nullable()
})

export type SubmissionAnswerUpdateSchemaType = z.infer<typeof submissionAnswerUpdateSchema>

export interface manageSubmissionStudentAnswerDto {
    id?: string;
    submissionStudentSignId: string;
    optionalAnswer?: string;

    SubmissionAnswerModule: FileModuleInterface[]
}