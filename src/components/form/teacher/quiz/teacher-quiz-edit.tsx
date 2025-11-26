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
import { RequiredStarMark } from "@/components/required-star-mark";
import { useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { dateStringDate } from "@/lib/date";
import { Pen } from "lucide-react";
import { UseQuiz } from "@/hooks/api/use-quiz";

const TeacherQuizEdit = ({
  quizId,
}: {
  quizId: string;
}) => {
  const {updateValue, updateData, changeValue, fetchFindOneByIdForUpdatePurpose} = UseQuiz()

  useEffect(() => {
    if (quizId) {
      fetchFindOneByIdForUpdatePurpose({id: quizId})
    }
  }, [quizId])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await updateData(e, {id: quizId})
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
          <DialogTitle>Edit Quiz</DialogTitle>
          <DialogDescription>
            Edit sesi quiz untuk kelas Anda.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-1">
              <Label htmlFor="title">
                Judul <RequiredStarMark />
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="Judul Quiz"
                value={updateValue.title}
                onChange={(e) =>
                  changeValue(({ key: 'title', type: 'UPDATE', value: e.target.value }))
                }
                required
              />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="description">
                Deskripsi <RequiredStarMark />
              </Label>
              <Textarea placeholder="Deskripsi" value={updateValue.description} onChange={(e) => changeValue({ key: 'description', type: 'UPDATE', value: e.target.value })} />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="start-date">
                Mulai <RequiredStarMark />
              </Label>
              <Input
                id="start-date"
                type="datetime-local"
                value={dateStringDate({ date: updateValue.startedAt })}
                onChange={(e) =>
                  changeValue(({
                    key: 'startedAt',
                    type: 'UPDATE',
                    value: e.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="end-date">
                Selesai <RequiredStarMark />
              </Label>
              <Input
                id="end-date"
                type="datetime-local"
                value={dateStringDate({ date: updateValue.endedAt })}
                onChange={(e) =>
                  changeValue(({
                    key: 'endedAt',
                    type: 'UPDATE',
                    value: e.target.value,
                  }))
                }
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full bg-custom-yellow hover:bg-custom-hoveryellow">Edit</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherQuizEdit;
