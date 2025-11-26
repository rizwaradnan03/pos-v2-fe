import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"

export const FetchFindManyDiscussionByLessonIdAndActive = async ({lessonId}: {lessonId: string}) => {
    try {
        const fetch = await ApiManager(`/discussion/find-many-by-lesson-id-and-active/${lessonId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}