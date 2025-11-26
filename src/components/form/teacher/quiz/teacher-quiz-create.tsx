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
import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { dateStringDate } from "@/lib/date";
import { Plus } from "lucide-react";
import OneClickButton from "@/components/button/one-click-button";
import { UseQuiz } from "@/hooks/api/use-quiz";

const TeacherQuizCreate = ({
  lessonId,
}: {
  lessonId: string;
}) => {
  const [submitted, setSubmitted] = useState<boolean>(false)
  const { createValue, createData, changeValue } = UseQuiz()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await createData(e)
  };

  useEffect(() => {
    if(lessonId){
      changeValue({key: 'lessonId', type: 'CREATE', value: lessonId})
    }
  }, [lessonId])

  return (
    <Dialog>
      <DialogTrigger className="self-end">
        <Button size="sm">
          <Plus /> Buat Quiz
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tambah Quiz</DialogTitle>
          <DialogDescription>
            Buat sesi quiz baru untuk kelas Anda.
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
                value={createValue.title}
                onChange={(e) =>
                  changeValue(({ key: 'title', type: 'CREATE', value: e.target.value }))
                }
                required
              />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="description">
                Deskripsi
              </Label>
              <Textarea value={createValue.description} onChange={(e) => changeValue({ key: 'description', type: 'CREATE', value: e.target.value })} />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="start-date">
                Mulai <RequiredStarMark />
              </Label>
              <Input
                id="start-date"
                type="datetime-local"
                value={dateStringDate({ date: createValue.startedAt })}
                onChange={(e) =>
                  changeValue(({
                    key: 'startedAt',
                    type: 'CREATE',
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
                value={dateStringDate({ date: createValue.endedAt })}
                onChange={(e) =>
                  changeValue(({
                    key: 'endedAt',
                    type: 'CREATE',
                    value: e.target.value,
                  }))
                }
                required
              />
            </div>
          </div>
          <DialogFooter>
            <OneClickButton submitted={submitted} style="w-full bg-custom-green hover:bg-custom-hovergreen">Submit</OneClickButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherQuizCreate;
