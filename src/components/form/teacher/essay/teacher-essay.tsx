import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Paperclip } from "lucide-react";
import TeacherEssayCreate from "./teacher-essay-create";
import { dateFormattedDateWithTime } from "@/lib/date";
import { useNavigate, useParams } from "react-router-dom";
import TeacherEssayEdit from "./teacher-essay-edit";
import { LoadingStateTable } from "@/components/state/loading-state";
import { UseEssay } from "@/hooks/api/use-essay";
import { useEffect } from "react";

const TeacherEssayComponent = ({ lessonId }: { lessonId: string }) => {
  const {courseId, classCourseId} = useParams()
  const navigate = useNavigate()

  const {datas: dataEssay, isLoading: isLoadingEssay, fetchFindManyByLessonId} = UseEssay()

  const handleNavigateTeacherEssayStudent = (essayId: string) => {
    navigate(`/teacher/class/course/${courseId}/class-course/${classCourseId}/lesson/${lessonId}/learning/essay/${essayId}`)
  }

  const handleNavigateManageQuestions = (essayId: string) => {
    navigate(`/teacher/class/course/${courseId}/class-course/${classCourseId}/lesson/${lessonId}/learning/essay/${essayId}/manage-questions`)
  }

  useEffect(() => {
    if(lessonId){
      fetchFindManyByLessonId({lessonId: lessonId})
    }
  }, [lessonId])

  return (
    <>
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Daftar Essay</h3>
        <TeacherEssayCreate lessonId={lessonId} />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead className="text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!isLoadingEssay ? (
              dataEssay?.map((essay, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{essay.title}</TableCell>
                  <TableCell>{essay.Lesson?.ClassCourse?.Class?.ClassLevel?.title}</TableCell>
                  <TableCell>{dateFormattedDateWithTime({dateValue: essay.endedAt})}</TableCell>
                  <TableCell className="text-left">
                  <div className="flex justify-end gap-2">
                    <TeacherEssayEdit essayId={essay.id} key={index} />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleNavigateTeacherEssayStudent(essay.id)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      <span className="hidden sm:inline">Lihat</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleNavigateManageQuestions(essay.id)}
                    >
                      <Paperclip className="h-4 w-4 mr-1" />
                      <span className="hidden sm:inline">Soal</span>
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

export default TeacherEssayComponent;
