import { CreateCbtPackage } from "@/api/cbt-package";
import { FetchFindManyCourseEditionIsActive } from "@/api/course-edition";
import OneClickButton from "@/components/button/one-click-button";
import { RequiredStarMark } from "@/components/required-star-mark";
import { Button } from "@/components/ui/button";
import { CardDescription } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UseFetch } from "@/hooks/use-fetch";
import { ISCourseEdition } from "@/interfaces/api/course-edition-api-interface";
import { createCbtPackageDto } from "@/interfaces/dto/cbt-package.dto";
import { WebRefresh } from "@/lib/web";
import { Plus } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const AdminCbtPackageCreate = ({ cbtId }: { cbtId: string }) => {
  const [cbtPackage, setCbtPackage] = useState<createCbtPackageDto>({
    name: "",
    cbtId: cbtId,
    courseEditionId: "",
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setSubmitted(true);
      await CreateCbtPackage({ data: cbtPackage });

      toast.success("Berhasil membuat paket!");

      WebRefresh();
    } catch (error: any) {
      toast.error(error);
    } finally {
      setSubmitted(false);
    }
  };

  const { data: dataCourseEdition } = UseFetch<ISCourseEdition[]>({
    key: "adminCourseEdition",
    dependencies: [],
    apiFunction: async () => {
      return await FetchFindManyCourseEditionIsActive({ isActive: "true" });
    },
  });

  return (
    <Dialog>
      <DialogTrigger>
        <Button size={"sm"}>
          <Plus />
          Buat
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Buat Paket Baru</DialogTitle>
        </DialogHeader>
        <CardDescription>
          Tambahkan paket untuk kebutuhkan ujian
        </CardDescription>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="courseEdition" className="font-medium">
              Mata Pelajaran <RequiredStarMark />
            </label>
            <Select
              value={cbtPackage.courseEditionId}
              onValueChange={(value) =>
                setCbtPackage({ ...cbtPackage, courseEditionId: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Pilih tingkatan kelas" />
              </SelectTrigger>
              <SelectContent>
                {dataCourseEdition?.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    ({item.AcademicYear?.title}) - ({item.ClassLevel?.title}) -{" "}
                    {item.Course?.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="title" className="font-medium">
              Nama <RequiredStarMark />
            </label>
            <Input
              id="title"
              type="text"
              placeholder="A"
              value={cbtPackage.name}
              onChange={(e) =>
                setCbtPackage({ ...cbtPackage, name: e.target.value })
              }
            />
          </div>

          <OneClickButton
            submitted={submitted}
            style="bg-custom-green hover:bg-custom-hovergreen"
          >
            Submit
          </OneClickButton>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AdminCbtPackageCreate;
