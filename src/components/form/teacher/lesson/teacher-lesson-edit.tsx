import OneClickButton from "@/components/button/one-click-button";
import SubmissionDropzone from "@/components/dropzone/submission-dropzone";
import { RequiredStarMark } from "@/components/required-star-mark";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { UseLesson } from "@/hooks/api/use-lesson";
import { FileModuleInterface } from "@/interfaces/file-interface";
import { Pen } from "lucide-react";
import { useEffect, useState } from "react";

const TeacherLessonEdit = ({ lessonId }: { lessonId: string }) => {
    const [submitted, setSubmitted] = useState<boolean>(false)

    const { updateData, changeValue, fetchFindOneByIdForManagePurpose, updateValue } = UseLesson()

    useEffect(() => {
        fetchFindOneByIdForManagePurpose({ id: lessonId })
    }, [lessonId])

    const setLessonModuleFunc = (newModule: FileModuleInterface[]) => {
        changeValue({ key: 'LessonModule', type: 'UPDATE', value: newModule })
    }

    const onSubmit = async (e: React.FormEvent) => {
        updateData(e, { id: lessonId })
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="shrink-0 border-amber-200 text-amber-700 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-400 dark:hover:bg-amber-950 bg-transparent"
                >
                    <Pen className="h-3 w-3 mr-1" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Pertemuan</DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit}>
                    <div className="flex flex-col gap-4">
                        <div>
                            <label htmlFor="title">Judul <RequiredStarMark /></label>
                            <Input
                                type="text"
                                id="title"
                                value={updateValue.title}
                                onChange={(e) => changeValue({ key: 'title', type: 'UPDATE', value: e.target.value })}
                                placeholder="Contoh: Pertemuan 1"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="title">Modul</label>
                            <SubmissionDropzone files={updateValue.LessonModule} setFiles={setLessonModuleFunc} parentId={lessonId as string} />
                        </div>
                        <div>
                            <OneClickButton submitted={submitted} style="w-full bg-custom-yellow hover:bg-custom-hoveryellow">
                                <Pen />
                            </OneClickButton>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default TeacherLessonEdit
