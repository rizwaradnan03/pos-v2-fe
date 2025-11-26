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
import { Plus } from "lucide-react";
import { useEffect } from "react";

const TeacherLessonCreate = ({ classCourseId }: { classCourseId: string }) => {
    const {createValue, changeValue, createData} = UseLesson()

    const setLessonModuleFunc = (newModule: FileModuleInterface[]) => {
        changeValue({key: 'LessonModule', type: 'CREATE', value: newModule})
    }

    const onSubmit = async (e: React.FormEvent) => {
        await createData(e)
    };

    useEffect(() => {
        if(classCourseId){
            changeValue({key: 'classCourseId', type: 'CREATE', value: classCourseId})
        }
    }, [classCourseId])

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-custom-green hover:bg-custom-hovergreen p-2 text-white rounded-md">
                    <Plus /> Tambah Pertemuan
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Tambah Data Pertemuan</DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit}>
                    <div className="flex flex-col gap-4">
                        <div>
                            <label htmlFor="title">Judul <RequiredStarMark /></label>
                            <Input
                                type="text"
                                id="title"
                                value={createValue.title}
                                onChange={(e) => changeValue({key: 'title', type: 'CREATE', value: e.target.value})}
                                placeholder="Contoh: Pertemuan 1"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="title">Modul</label>
                            <SubmissionDropzone files={createValue.LessonModule} setFiles={setLessonModuleFunc} parentId={createValue.id as string} />
                        </div>
                        <div>
                            <Button className="w-full" type="submit">
                                Submit
                            </Button>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default TeacherLessonCreate
