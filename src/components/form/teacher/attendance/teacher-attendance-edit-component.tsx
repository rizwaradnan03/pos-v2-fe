import { useEffect } from "react";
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
import { Pen } from "lucide-react";
import { UseAttendance } from "@/hooks/api/use-attendance";

const TeacherAttendanceEditComponent = ({ attendanceId }: { attendanceId: string }) => {
  const { updateData, updateValue, fetchFindOneByIdForUpdatePurpose, changeValue } = UseAttendance()

  useEffect(() => {
    if (attendanceId) {
      fetchFindOneByIdForUpdatePurpose({ id: attendanceId })
    }
  }, [attendanceId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateData(e, { id: attendanceId })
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
          <DialogTitle>Edit Absensi</DialogTitle>
          <DialogDescription>
            Edit sesi absensi untuk kelas Anda.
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
              placeholder="Judul Absensi"
              value={updateValue.title}
              onChange={(e) => changeValue({ key: "title", type: "UPDATE", value: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="startedAt" className="font-medium">
              Mulai <RequiredStarMark />
            </label>
            <Input
              id="startedAt"
              type="datetime-local"
              value={updateValue.startedAt}
              onChange={(e) => changeValue({ key: "startedAt", type: "UPDATE", value: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="endedAt" className="font-medium">
              Berakhir <RequiredStarMark />
            </label>
            <Input
              id="endedAt"
              type="datetime-local"
              value={updateValue.endedAt}
              onChange={(e) => changeValue({ key: "endedAt", type: "UPDATE", value: e.target.value })}
            />
          </div>

          <Button type="submit" className="bg-custom-yellow hover:bg-custom-hoveryellow">Edit</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TeacherAttendanceEditComponent;
