import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { RequiredStarMark } from "@/components/required-star-mark";
import { Plus } from "lucide-react";
import { dateStringDate } from "@/lib/date";
import OneClickButton from "@/components/button/one-click-button";
import { UseAttendance } from "@/hooks/api/use-attendance";

const TeacherAttendanceCreateComponent = ({ lessonId }: { lessonId: string }) => {
  const [submitted, setSubmitted] = useState<boolean>(false)

  const {createValue, changeValue, createData} = UseAttendance()

  const handleSubmit = async (e: React.FormEvent) => {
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
      <DialogTrigger>
        <Button size="sm">
          <Plus />
          Buat Absensi
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Buat Absensi</DialogTitle>
          <DialogDescription>
            Buat sesi absensi baru untuk kelas Anda.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="title" className="font-medium">
              Judul <RequiredStarMark />
            </label>
            <Input
              id="title"
              type="text"
              placeholder="Judul"
              value={createValue.title}
              onChange={(e) => changeValue({key: 'title', type: 'CREATE', value: e.target.value})}
            />
          </div>

          <div>
            <label htmlFor="startedAt" className="font-medium">
              Mulai <RequiredStarMark />
            </label>
            <Input
              id="startedAt"
              type="datetime-local"
              value={dateStringDate({date: createValue.startedAt})}
              onChange={(e) => changeValue({key: 'startedAt', type: 'CREATE', value: e.target.value})}
            />
          </div>

          <div>
            <label htmlFor="endedAt" className="font-medium">
              Berakhir <RequiredStarMark />
            </label>
            <Input
              id="endedAt"
              type="datetime-local"
              value={dateStringDate({date: createValue.endedAt})}
              onChange={(e) => changeValue({key: 'endedAt', type: 'CREATE', value: e.target.value})}
            />
          </div>

          <OneClickButton submitted={submitted} style="bg-custom-green hover:bg-custom-hovergreen">Submit</OneClickButton>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherAttendanceCreateComponent;
