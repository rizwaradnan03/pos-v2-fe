import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { dateEpoch, dateFormattedDateWithTime } from "@/lib/date";
import Dropzone from "../dropzone/dropzone";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "../ui/button";
import { submissionStudentSignUpdateSchema } from "@/interfaces/dto/submission-student-sign.dto";
import { jwtGetDecodedAccessToken } from "@/lib/jwt";
import { submissionAnswerCreateSchema } from "@/interfaces/dto/submission-answer.dto";
import { ISSubmissionStudentSign } from "@/interfaces/api/submission-student-sign-api-interface";
import { UpdateSubmissionStudentSign } from "@/api/submission-student-sign";
import { CreateSubmissionAnswer } from "@/api/submission-answer";
import { CreateManySubmissionAnswerModule } from "@/api/submission-answer-module";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";

const SubmissionDialog = ({
  selectedSubmissionStudent,
  isDialogOpen,
  setIsDialogOpen,
}: {
  selectedSubmissionStudent: ISSubmissionStudentSign;
  isDialogOpen: boolean;
  setIsDialogOpen: (value: boolean) => void;
}) => {
  const [type, setType] = useState<"CREATE" | "UPDATE">("CREATE");
  const [files, setFiles] = useState<string[] | undefined>(undefined);
  const [description, setDescription] = useState<string | undefined>(undefined)

  const handleSubmissionSubmit = async () => {
    if (!files) {
      toast.error("File tidak boleh kosong!");

      return;
    }

    try {
      const decodedToken = jwtGetDecodedAccessToken();

      const updateSubmissionStudentSignPayload = {
        isDone: true,
        studentId: decodedToken?.id,
        submissionId: selectedSubmissionStudent.Submission?.id,
      } as submissionStudentSignUpdateSchema;

      const updateSubmissionStudentSign = await UpdateSubmissionStudentSign({
        id: selectedSubmissionStudent?.id as string,
        data: updateSubmissionStudentSignPayload,
      });

      if (type === "CREATE") {
        const createSubmissionAnswerPayload = {
          submissionStudentSignId: updateSubmissionStudentSign.data.id,
        } as submissionAnswerCreateSchema;

        const createSubmissionAnswer = await CreateSubmissionAnswer({
          data: createSubmissionAnswerPayload,
        });

        await CreateManySubmissionAnswerModule({
          data: {
            files: files,
            submissionAnswerId: createSubmissionAnswer.data.id,
          },
        });
      } else if (type === "UPDATE") {
      }

      window.location.reload();
      toast.success("Berhasil mengirim tugas!");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (
      selectedSubmissionStudent?.SubmissionAnswer
    ) {
      setType("UPDATE");
    }
  }, [selectedSubmissionStudent]);

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {selectedSubmissionStudent?.Submission?.title}
          </DialogTitle>
          <DialogDescription>
            <div className="flex flex-col gap-4 mt-2">
              <div className="text-sm text-muted-foreground space-y-1">
                <p>
                  <span className="font-semibold">Selesai:</span>{" "}
                  {dateFormattedDateWithTime({
                    dateValue: selectedSubmissionStudent?.Submission?.dueDate,
                  })}
                </p>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
        {selectedSubmissionStudent?.isDone == false &&
          selectedSubmissionStudent.Submission?.dueDate &&
          dateEpoch({
            dateValue: selectedSubmissionStudent.Submission.dueDate,
          }) > Date.now() && (
            <div className="flex flex-col gap-4">
              <div>
                <Label>
                  <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                </Label>
              </div>
              <div className="flex flex-col gap-4 mt-2">
                <Dropzone maximumFiles={10} setFiles={setFiles} files={files} />
              </div>
              <Button onClick={handleSubmissionSubmit}>Submit</Button>
            </div>
          )}
      </DialogContent>
    </Dialog>
  );
};

export default SubmissionDialog;
