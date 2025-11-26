import { ISSubmissionAnswerModule } from "@/interfaces/api/submission-answer-module-api-interface"

const TeacherSubmissionRenderFilePreview = ({submissionAnswerModule}: {submissionAnswerModule: ISSubmissionAnswerModule}) => {
  return (
    <iframe src={import.meta.env.VITE_API_URL + submissionAnswerModule.file + '#toolbar=0'} className="w-full h-[70vh]" title="File Tugas">

    </iframe>
  )
}

export default TeacherSubmissionRenderFilePreview