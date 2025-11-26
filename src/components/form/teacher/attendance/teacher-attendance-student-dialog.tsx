import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ISAttendanceStudent } from "@/interfaces/api/attendance-student-api-interface";
import { dateFormattedDateWithTime } from "@/lib/date";

const TeacherAttendanceStudentDialog = ({
  open,
  onOpenChange,
  data,
  onChangeValue
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  data: ISAttendanceStudent[];
  onChangeValue: (id: string, index: number, value: string | boolean, type: 'present' | 'reason') => Promise<void>;
}) => {

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full sm:max-w-[475px] sm:w-full overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Absensi Murid</DialogTitle>
        </DialogHeader>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Siswa</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Alasan</TableHead>
                <TableHead>Waktu Absen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell
                    className="text-center py-4 text-muted-foreground"
                  >
                    Tidak ada data siswa yang ditemukan
                  </TableCell>
                </TableRow>
              ) : (
                data.map((student, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {student.Student?.PersonalInformation?.name}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={student.isPresent ? "true" : "false"}
                        onValueChange={(value) =>
                          onChangeValue(student.id, index, value === "true", "present")
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="true">Hadir</SelectItem>
                          <SelectItem value="false">Tidak Hadir</SelectItem>
                        </SelectContent>
                      </Select>

                    </TableCell>
                    <TableCell>
                      <Select onValueChange={(e) => onChangeValue(student.id, index, e as string, 'reason')} value={student.reason ?? ""}>
                        <SelectTrigger>
                          <SelectValue placeholder="Alasan" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="izin">Izin</SelectItem>
                          <SelectItem value="macet">Macet</SelectItem>
                          <SelectItem value="telat">Telat</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>{dateFormattedDateWithTime({ dateValue: student.updatedAt })}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

      </DialogContent>
    </Dialog>
  );
};

export default TeacherAttendanceStudentDialog;
