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
import TeacherSubmissionCreate from "./teacher-submission-create";
import { dateFormattedDateWithTime } from "@/lib/date";
import { Eye, Trash } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import TeacherSubmissionEdit from "./teacher-submission-edit";
import { LoadingStateTable } from "@/components/state/loading-state";
import { UseSubmission } from "@/hooks/api/use-submission";
import { useEffect } from "react";

const TeacherSubmissionComponent = ({ lessonId }: { lessonId: string }) => {
  const { courseId, classCourseId } = useParams()
  const navigate = useNavigate()

  const {datas: dataSubmission, isLoading: isLoadingSubmission, fetchFindManyByLessonId} = UseSubmission()

  useEffect(() => {
    if(lessonId){
      fetchFindManyByLessonId({lessonId: lessonId})
    }
  }, [lessonId])

  const handleNavigateTeacherSubmissionStudent = (submissionId: string) => {
    navigate(`/teacher/class/course/${courseId}/class-course/${classCourseId}/lesson/${lessonId}/learning/submission/${submissionId}`)
  }

  return (
    <>
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Daftar Tugas</h3>
        <TeacherSubmissionCreate lessonId={lessonId} />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul</TableHead>
              <TableHead>Deskripsi</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!isLoadingSubmission ? (
              dataSubmission && dataSubmission.map((submission, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{submission.title}</TableCell>
                  <TableCell className="font-medium">{submission.description}</TableCell>
                  <TableCell>{dateFormattedDateWithTime({ dateValue: submission.dueDate })}</TableCell>
                  <TableCell>
                    <Badge className={submission.isActive ? "bg-blue-500" : "bg-red-500"}>{submission.isActive ? "Aktif" : "Tidak Aktif"}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-row gap-3">
                      <TeacherSubmissionEdit submissionId={submission.id} />
                      <Button variant="outline" size="sm" onClick={() => handleNavigateTeacherSubmissionStudent(submission.id)}>
                        <Eye className="h-4 w-4 mr-1" />
                        <span className="hidden sm:inline">Lihat</span>
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleNavigateTeacherSubmissionStudent(submission.id)}>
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
    </>
  );
};

export default TeacherSubmissionComponent;
