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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { UseEssay } from "@/hooks/api/use-essay";
import { dateStringDate } from "@/lib/date";
import { Pen } from "lucide-react";
import { useEffect } from "react";

const TeacherEssayEdit = ({ essayId }: { essayId: string }) => {
  const {updateValue, updateData, fetchFindOneByIdForUpdatePurpose, changeValue} = UseEssay()

  useEffect(() => {
    if (essayId) {
      fetchFindOneByIdForUpdatePurpose({id: essayId})
    }
  }, [essayId])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await updateData(e, {id: essayId})
  };

  return (
    <div>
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
            <DialogTitle>Edit Essay</DialogTitle>
            <DialogDescription>
              Edit sesi essay baru untuk kelas Anda.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-1">
                <Label htmlFor="title">
                  Judul <RequiredStarMark />
                </Label>
                <Input
                  type="text"
                  id="title"
                  className="col-span-3"
                  value={updateValue.title}
                  placeholder="Judul Essay"
                  onChange={(e) =>
                    changeValue({key: 'title', type: 'UPDATE', value: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="description">
                  Deskripsi
                </Label>
                <Textarea value={updateValue.description} className="col-span-3" placeholder="Deskripsi" onChange={(e) => changeValue({key: 'description', type: 'UPDATE', value: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-1">
                  <Label htmlFor="due-date">
                    Menggunakan Ai <RequiredStarMark />
                  </Label>
                  <Switch checked={updateValue.isAiCheck} onCheckedChange={(e) => changeValue({key: 'isAiCheck', type: 'UPDATE', value: e })} />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="due-date">
                    Dikerjakan Berulang <RequiredStarMark />
                  </Label>
                  <Switch checked={updateValue.isRepeatable} onCheckedChange={(e) => changeValue({key: 'isRepeatable', type: 'UPDATE', value: e })} />
                </div>
              </div>
              <div className="grid gap-1">
                <Label htmlFor="due-date">
                  Mulai <RequiredStarMark />
                </Label>
                <Input
                  type="datetime-local"
                  id="due-date"
                  className="col-span-3"
                  value={dateStringDate({ date: updateValue.startedAt })}
                  onChange={(e) =>
                    changeValue({key: 'startedAt', type: 'UPDATE', value: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="due-date">
                  Selesai <RequiredStarMark />
                </Label>
                <Input
                  type="datetime-local"
                  id="due-date"
                  className="col-span-3"
                  value={dateStringDate({ date: updateValue.endedAt })}
                  onChange={(e) =>
                    changeValue({key: 'endedAt', type: 'UPDATE', value: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <DialogFooter className="w-full">
              <Button type="submit" className="w-full bg-custom-yellow hover:bg-custom-hoveryellow">
                Submit
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TeacherEssayEdit;
