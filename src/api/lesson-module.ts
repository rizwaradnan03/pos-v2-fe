import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const CreateLessonModule = async ({files, lessonId}: {files: string[], lessonId: string}) => {
    try {
        const create = await ApiManager('/lesson-module/create-many-using-base-64', {
            method: 'POST',
            data: {
                files: files,
                lessonId: lessonId
            }
        })

        return create.data
    } catch (error: any) {
        errorApiFunction(error)
    }
}