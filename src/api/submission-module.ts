import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const CreateSubmissionModule = async ({files, submissionId}: {files: string[], submissionId: string}) => {
    try {
        const create = await ApiManager('/submission-module/create-many-using-base-64', {
            method: 'POST',
            data: {
                files: files,
                submissionId: submissionId
            }
        })

        return create.data
    } catch (error: any) {
        errorApiFunction(error)
    }
}