import { FetchFindManyCbtStudentSignByCourseEditionIdForManagePurpose, ManageCbtStudentSign } from "@/api/cbt-student-sign";
import OneClickButton from "@/components/button/one-click-button";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { manageCbtStudentSignDto } from "@/interfaces/dto/cbt-student-sign.dto";
import { WebRefresh } from "@/lib/web";
import { SquareChartGantt } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const AdminCbtStudentSignManage = ({
  cbtAssignPackageId,
}: {
  cbtAssignPackageId: string;
}) => {
  const [modifiedSign, setModifiedSign] = useState<
    manageCbtStudentSignDto[]
  >([]);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const fetchData = async () => {
    try {
      const fetch =
        await FetchFindManyCbtStudentSignByCourseEditionIdForManagePurpose(
          {
            cbtAssignPackageId: cbtAssignPackageId as string
        }
        );

      setModifiedSign(fetch.data);
    } catch (error: any) {
      toast.error(error);
    }
  };

  useEffect(() => {
    if (cbtAssignPackageId) {
      fetchData();
    }
  }, [cbtAssignPackageId]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setSubmitted(true);
      await ManageCbtStudentSign({
        cbtAssignPackageId: cbtAssignPackageId as string,
        data: modifiedSign,
      });
      toast.success("Berhasil manajemen murid!");

      WebRefresh();
    } catch (error: any) {
      toast.error(error);
    } finally {
      setSubmitted(false);
    }
  };

  const handleCheckedChange = (index: number, value: boolean) => {
    setModifiedSign((prev) =>
      prev.map((prevVal, indexPrev) => {
        if (indexPrev == index) {
          return { ...prevVal, isExisting: value };
        }

        return prevVal;
      })
    );
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button size={"sm"}>
          <SquareChartGantt />
          Murid
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manajemen murid cbt</DialogTitle>
        </DialogHeader>
        <DialogDescription>Tentukan murid untuk cbt</DialogDescription>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {modifiedSign.map((course, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={course.isExisting}
                  onCheckedChange={(e) =>
                    handleCheckedChange(index, e as boolean)
                  }
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label className="text-sm font-medium cursor-pointer">
                  {course.name}
                </Label>
              </div>
            </div>
          ))}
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
