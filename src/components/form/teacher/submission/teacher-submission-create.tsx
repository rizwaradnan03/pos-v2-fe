import OneClickButton from "@/components/button/one-click-button";
import SubmissionDropzone from "@/components/dropzone/submission-dropzone";
import { RequiredStarMark } from "@/components/required-star-mark";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UseSubmission } from "@/hooks/api/use-submission";
import { FileModuleInterface } from "@/interfaces/file-interface";
import { dateStringDate } from "@/lib/date";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

const TeacherSubmissionCreate = ({ lessonId }: { lessonId: string }) => {
  const [submitted, setSubmitted] = useState<boolean>(false);

  const {createValue, changeValue, createData} = UseSubmission()

  const setFiles = (newFile: FileModuleInterface[]) => {
    changeValue({key: 'SubmissionModule', type: 'CREATE', value: newFile});
  };

  const handleCreateSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    await createData(e)
  };
  
  useEffect(() => {
    if(lessonId){
      changeValue({key: 'lessonId', type: 'CREATE', value: lessonId})
    }
  }, [lessonId])

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Buat Tugas
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tambah Tugas</DialogTitle>
          <DialogDescription>
            Buat sesi tugas baru untuk kelas Anda
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreateSubmission}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-1">
              <Label htmlFor="title">
                Judul <RequiredStarMark />
              </Label>
              <Input
                type="text"
                id="title"
                className="col-span-3"
                placeholder="Judul Tugas"
                value={createValue.title}
                onChange={(e) =>
                  changeValue({ key: 'title', type: 'CREATE', value: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="description">Deskripsi</Label>
              <Textarea
                id="description"
                className="col-span-3"
                placeholder="Deskripsi Tugas"
                value={createValue.description}
                onChange={(e) =>
                  changeValue({ key: 'description', type: 'CREATE', value: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="due-date">
                Deadline <RequiredStarMark />
              </Label>
              <Input
                type="datetime-local"
                id="due-date"
                className="col-span-3"
                value={dateStringDate({ date: createValue.dueDate })}
                onChange={(e) =>
                  changeValue({ key: 'dueDate', type: 'CREATE', value: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="module">Modul</Label>
              <SubmissionDropzone
                files={createValue.SubmissionModule}
                setFiles={setFiles}
                maxFiles={4}
                parentId={createValue.id}
              />
            </div>
          </div>
          <DialogFooter>
            <OneClickButton
              submitted={submitted}
              style="w-full bg-custom-green hover:bg-custom-hovergreen"
            >
              Submit
            </OneClickButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherSubmissionCreate;
