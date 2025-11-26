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
import { Eye, Paperclip } from "lucide-react";
import TeacherQuizCreate from "./teacher-quiz-create";
import { useLocation, useNavigate } from "react-router-dom";
import TeacherQuizEdit from "./teacher-quiz-edit";
import { dateFormattedDateWithTime } from "@/lib/date";
import { LoadingStateTable } from "@/components/state/loading-state";
import { UseQuiz } from "@/hooks/api/use-quiz";
import { useEffect } from "react";

const TeacherQuizComponent = ({ lessonId }: { lessonId: string }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const {datas: dataQuiz, isLoading: isLoadingQuiz, fetchFindManyByLessonId} = UseQuiz()

  const handleNavigateManageQuestions = ({quizId}: {quizId: string}) => {
    navigate(pathname + `/quiz/${quizId}/manage-questions`)
  }

  const handleNavigateToQuizStudent = ({ quizId }: { quizId: string }) => {
    navigate(pathname + `/quiz/${quizId}`);
  };

  useEffect(() => {
    if(lessonId){
      fetchFindManyByLessonId({lessonId: lessonId})
    }
  }, [lessonId])

  return (
    <>
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Daftar Quiz</h3>
        <TeacherQuizCreate lessonId={lessonId} />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Judul</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Jumlah Soal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Mulai</TableHead>
              <TableHead>Selesai</TableHead>
              <TableHead>Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!isLoadingQuiz ? (
              dataQuiz?.map((quiz, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{quiz.title}</TableCell>
                  <TableCell>
                    {quiz.Lesson?.ClassCourse?.Class?.ClassLevel?.title}
                  </TableCell>
                  <TableCell>
                    {quiz.QuizQuestion && quiz.QuizQuestion?.length > 0
                      ? quiz.QuizQuestion?.length
                      : "Belum Ada Soal"}
                  </TableCell>
                  <TableCell>
                    <Badge className={`${quiz.isActive == true ? "bg-blue-500" : "bg-red-500"}`}>{quiz.isActive == true ? "Aktif" : "Tidak Aktif"}</Badge>
                  </TableCell>
                  <TableCell>
                    {dateFormattedDateWithTime({dateValue: quiz.startedAt})}
                  </TableCell>
                  <TableCell>
                    {dateFormattedDateWithTime({dateValue: quiz.endedAt})}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-row gap-3">
                      <TeacherQuizEdit quizId={quiz.id} />
                       <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleNavigateToQuizStudent({ quizId: quiz.id })
                        }
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        <span className="hidden sm:inline">Lihat</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleNavigateManageQuestions({ quizId: quiz.id })
                        }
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

export default TeacherQuizComponent;
