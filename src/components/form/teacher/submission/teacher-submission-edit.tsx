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
import { Pen } from "lucide-react";
import { useEffect, useState } from "react";

const TeacherSubmissionEdit = ({ submissionId }: { submissionId: string }) => {
  const [submitted, setSubmitted] = useState<boolean>(false)

  const { updateValue, updateData, changeValue, fetchFindOneByIdForUpdatePurpose } = UseSubmission()

  const setFiles = (newFile: FileModuleInterface[]) => {
    changeValue({ key: 'SubmissionModule', type: 'UPDATE', value: [...newFile] })
  }

  useEffect(() => {
    if (submissionId) {
      fetchFindOneByIdForUpdatePurpose({ id: submissionId })
    }
  }, [submissionId])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    await updateData(e, { id: submissionId })
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Pen className="h-4 w-4 mr-1" />
          <span className="hidden sm:inline">
            Edit
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Tugas</DialogTitle>
          <DialogDescription>
            Edit sesi tugas untuk kelas Anda.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-1">
              <Label htmlFor="title">
                Judul
                {" "} <RequiredStarMark />
              </Label>
              <Input
                type="text"
                id="title"
                className="col-span-3"
                value={updateValue.title}
                onChange={(e) =>
                  changeValue({ key: 'title', type: 'UPDATE', value: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="description">
                Deskripsi
              </Label>
              <Textarea
                id="description"
                className="col-span-3"
                value={updateValue.description}
                onChange={(e) =>
                  changeValue({ key: 'description', type: 'UPDATE', value: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="due-date">
                Deadline
                {" "} <RequiredStarMark />
              </Label>
              <Input
                type="datetime-local"
                id="due-date"
                className="col-span-3"
                value={dateStringDate({ date: updateValue.dueDate })}
                onChange={(e) =>
                  changeValue({
                    key: 'dueDate',
                    type: 'UPDATE',
                    value: e.target.value
                  })
                }
                required
              />
            </div>
            <div className="grid gap-1">
              <Label htmlFor="module">
                Modul
              </Label>
              <SubmissionDropzone files={updateValue.SubmissionModule} setFiles={setFiles} maxFiles={4} parentId={updateValue.id} />

            </div>
          </div>
          <DialogFooter>
            <OneClickButton submitted={submitted} style="w-full bg-custom-yellow hover:bg-custom-hoveryellow">
              Edit
            </OneClickButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherSubmissionEdit;
