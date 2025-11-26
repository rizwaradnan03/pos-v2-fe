import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { dateFormattedDateWithTime } from "@/lib/date";
import { Eye, Trash } from "lucide-react";
import TeacherAttendanceCreateComponent from "./teacher-attendance-create";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { FetchFindManyAttendanceStudentByAttendanceId, ManageAttendanceStudent } from "@/api/attendance-student";
import TeacherAttendanceStudentDialog from "./teacher-attendance-student-dialog";
import { ISAttendanceStudent } from "@/interfaces/api/attendance-student-api-interface";
import TeacherAttendanceEditComponent from "./teacher-attendance-edit-component";
import { LoadingStateTable } from "@/components/state/loading-state";
import { attendanceStudentManageDto } from "@/interfaces/dto/attendance-student.dto";
import { UseAttendance } from "@/hooks/api/use-attendance";

const TeacherAttendanceComponent = ({ lessonId }: { lessonId: string }) => {
  const [studentAttendanceDialogShow, setStudentAttendanceDialogShow] = useState<boolean>(false)

  const {datas: dataAttendance, isLoading: isLoadingAttendance, fetchFindManyByLessonId} = UseAttendance()

  useEffect(() => {
    if(lessonId){
      fetchFindManyByLessonId({lessonId: lessonId})
    }
  }, [lessonId])

  const [attendanceStudents, setAttendanceStudents] = useState<ISAttendanceStudent[] | undefined>(undefined)  

  const handleShowStudentAttendance = async (attendanceId: string) => {
    try {
      const fetch = await FetchFindManyAttendanceStudentByAttendanceId({attendanceId: attendanceId})

      setAttendanceStudents(fetch.data)
      setStudentAttendanceDialogShow(true)
    } catch (error: any) {
      toast.error(error)
    }
  }

  const handleChangePresent = async (id: string, index: number, value: string | boolean, type: 'present' | 'reason') => {
    let updated: ISAttendanceStudent | undefined = undefined

    setAttendanceStudents((prev) => prev?.map((prevVal, indexPrev) => {
      if(indexPrev == index){
        if(type == 'present'){
          const update = {...prevVal, isPresent: value as boolean}          
          updated = update

          return update
        }else if(type == 'reason'){
          const update = {...prevVal, reason: value as string}          
          updated = update

          return update 
        }
      }

      return prevVal
    }))
    
    try {
  
        const payload = {
          isPresent: updated!.isPresent,
          reason: updated!.reason
        } as attendanceStudentManageDto
    
        await ManageAttendanceStudent({id: id, data: payload})

        toast.success("Berhasil mengubah!")
    } catch (error: any) {
      toast.error(error)
    }
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Daftar Absensi</h3>
        <TeacherAttendanceCreateComponent lessonId={lessonId} />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Tenggat Waktu</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!isLoadingAttendance ? (
              dataAttendance && dataAttendance.map((attendance, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{attendance.title}</TableCell>
                  <TableCell>{attendance.Lesson?.ClassCourse?.CourseEdition?.Course?.name}</TableCell>
                  <TableCell>{dateFormattedDateWithTime({dateValue: attendance.endedAt})}</TableCell>
                  <TableCell>
                    <Badge className={attendance.isActive ? "bg-blue-500" : "bg-red-500"}>{attendance.isActive ? "Aktif" : "Tidak Aktif"}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-row gap-3">
                        <TeacherAttendanceEditComponent attendanceId={attendance.id} />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleShowStudentAttendance(attendance.id)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        <span className="hidden sm:inline">Lihat</span>
                    </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleShowStudentAttendance(attendance.id)}
                      >
                        <Trash className="h-4 w-4 mr-1" />
                        <span className="hidden sm:inline">Hapus</span>
                    </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <LoadingStateTable />
            )}
          </TableBody>
        </Table>
      </div>
      <TeacherAttendanceStudentDialog open={studentAttendanceDialogShow} onOpenChange={setStudentAttendanceDialogShow} data={attendanceStudents ? attendanceStudents : []} onChangeValue={handleChangePresent}  />
    </>
  );
};

export default TeacherAttendanceComponent;
