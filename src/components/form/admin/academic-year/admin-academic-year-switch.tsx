import {
  FetchFindManyAcademicYearInActive,
  FetchFindOneAcademicYearActive,
  SwitchAcademicYear,
} from "@/api/academic-year";
import { AuthVerifyPassword } from "@/api/auth";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ISAcademicYear } from "@/interfaces/api/academic-year-api-interface";
import { WebRefresh } from "@/lib/web";
import { AlertCircle, Calendar, CalendarCog, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const AdminAcademicYearSwitch = () => {
  const [activeAcademicYear, setActiveAcamicYear] = useState<
    ISAcademicYear | undefined
  >(undefined);
  const [selectedNextAcademicYear, setSelectedNextAcademciYear] =
    useState<string>("");
  const [inactiveAcademicYear, setInactiveAcademicYear] = useState<
    ISAcademicYear[]
  >([]);

  const [verifyPassword, setVerifyPassword] = useState<{
    password: string;
    isValid: boolean;
  }>({ password: "", isValid: false });

  const handleVerifyPassword = async () => {
    
    if (!verifyPassword.password) {
      return toast.error("Password Harus terisi!");
    }

    try {
      const verifyPayload = {
        password: verifyPassword.password,
      };

      const verify = await AuthVerifyPassword({ data: verifyPayload });

      if (verify?.data == false) {
        toast.error("Password tidak valid!");
      } else {
        toast.success("Password valid!");
      }

      setVerifyPassword({ ...verifyPassword, isValid: verify?.data });
    } catch (error: any) {
      toast.error(error);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !verifyPassword.isValid ||
      !verifyPassword.password ||
      !selectedNextAcademicYear
    ) {
      return toast.error("Tidak dapat mengubah tahun akademik");
    }

    try {
      const payload = {
        academicYearId: selectedNextAcademicYear,
      };

      await SwitchAcademicYear({ data: payload });

      toast.success("Berhasil mengubah tahun ajaran!");
      WebRefresh();
    } catch (error: any) {
      toast.error(error);
    }
  };

  const fetchActive = async () => {
    try {
      const fetch = await FetchFindOneAcademicYearActive();

      setActiveAcamicYear(fetch.data);
    } catch (error: any) {
      toast.error(error);
    }
  };

  const fetchInActive = async () => {
    try {
      const fetch = await FetchFindManyAcademicYearInActive();

      setInactiveAcademicYear(fetch.data);
    } catch (error: any) {
      toast.error(error);
    }
  };

  useEffect(() => {
    fetchActive();
    fetchInActive();
  }, []);

  return (
    <Dialog>
      <DialogTrigger>
        <Button
          className="bg-custom-yellow hover:bg-custom-hoveryellow"
          size={"sm"}
        >
          <CalendarCog />
          Pindah Tahun Ajaran (Manual)
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Pindah Tahun Ajaran</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          <div className="flex flex-row gap-2">
            <AlertCircle className="text-red-500" />
            <div className="uppercase">
              dapat menonaktifkan segala pelajaran dan aktivitas yang sedang
              berlangsung
            </div>
          </div>
        </DialogDescription>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex flex-row justify-between">
              <div className="flex flex-col gap-4">
                <Label>Tahun Ajaran Saat Ini</Label>
                <Input value={activeAcademicYear?.title} disabled readOnly />
              </div>
              <div className="flex flex-col gap-4">
                <Label>Tahun Ajaran Tujuan</Label>
                <Select onValueChange={(e) => setSelectedNextAcademciYear(e)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tahun ajaran" />
                  </SelectTrigger>
                  <SelectContent className="w-full">
                    {inactiveAcademicYear.map((year, index) => (
                      <SelectItem value={year.id} key={index}>
                        {year.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-row gap-4">
              <div className="w-3/4">
                <Input
                  value={verifyPassword.password}
                  onChange={(e) =>
                    setVerifyPassword({
                      ...verifyPassword,
                      password: e.target.value,
                    })
                  }
                  placeholder="Verifikasi Password"
                />
              </div>
              <div className="w-1/4">
                <Button onClick={() => handleVerifyPassword()} type="button" variant={'outline'}>
                 <ShieldCheck /> Verifikasi
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <div className="w-full">
              <Button
                className="w-full bg-custom-yellow hover:bg-custom-hoveryellow"
                disabled={!verifyPassword.isValid}
                type="submit"
              >
                <Calendar /> Ubah
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
