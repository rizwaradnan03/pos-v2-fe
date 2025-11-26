import OneClickButton from "@/components/button/one-click-button";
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
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

const TeacherEssayCreate = ({ lessonId }: { lessonId: string }) => {
  const [submitted, setSubmitted] = useState<boolean>(false)
  const {createValue, createData, changeValue} = UseEssay()

  const handleCreateEssay = async (e: React.FormEvent) => {
    e.preventDefault()

    await createData(e)
  };

  useEffect(() => {
    if(lessonId){
      changeValue({key: 'lessonId', type: 'CREATE', value: lessonId})
    }
  }, [lessonId])

  return (
    <div>
      <Dialog>
        <DialogTrigger className="self-end">
          <Button size="sm">
            <Plus /> Buat Essay
          </Button>
        </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tambah Essay</DialogTitle>
            <DialogDescription>
              Buat sesi essay baru untuk kelas Anda.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateEssay}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-1">
                <Label htmlFor="title">
                  Judul <RequiredStarMark />
                </Label>
                <Input
                  type="text"
                  id="title"
                  className="col-span-3"
                  value={createValue.title}
                  placeholder="Judul Essay"
                  onChange={(e) =>
                    changeValue({key: 'title', type: 'CREATE', value: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="description">
                  Deskripsi
                </Label>
                <Textarea value={createValue.description} className="col-span-3" placeholder="Deskripsi" onChange={(e) => changeValue({key: 'description', type: 'CREATE', value: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-1">
                  <Label htmlFor="due-date">
                    Menggunakan Ai <RequiredStarMark />
                  </Label>
                  <Switch checked={createValue.isAiCheck} onCheckedChange={(e) => changeValue({key: 'isAiCheck', type: 'CREATE', value: e })} />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="due-date">
                    Dikerjakan Berulang <RequiredStarMark />
                  </Label>
                  <Switch checked={createValue.isRepeatable} onCheckedChange={(e) => changeValue({key: 'isRepeatable', type: 'CREATE', value: e })} />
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
                  value={dateStringDate({ date: createValue.startedAt })}
                  onChange={(e) =>
                    changeValue({key: 'startedAt', type: 'CREATE', value: e.target.value })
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
                  value={dateStringDate({ date: createValue.endedAt })}
                  onChange={(e) =>
                    changeValue({key: 'endedAt', type: 'CREATE', value: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <OneClickButton submitted={submitted} style="bg-custom-green hover:bg-custom-hover-green w-full">Submit</OneClickButton>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TeacherEssayCreate;
