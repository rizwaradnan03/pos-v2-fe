import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "../ui/label"
import { Card, CardContent } from "../ui/card"
import ImageIcon from "../image-icon"
import { fileExtensionFromBase64 } from "@/lib/file-extension"
import { Badge } from "../ui/badge"
import { fileFormatFileSize, fileGenerateFakeName, fileGetEstimatedSize } from "@/lib/file"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../ui/dialog"
import { manageCbtQuizQuestionDto } from "@/interfaces/dto/cbt-quiz-question.dto"

const CbtQuizQuestionCard = ({ question, index, selectedAnswer, onAnswerSelect }: { question: manageCbtQuizQuestionDto, index: number, selectedAnswer: string, onAnswerSelect: (questionIndex: number, answerId: string) => void }) => {

  return (
    <div className="space-y-4">
      <div className="text-lg font-medium">
        {question.question}
      </div>
      <div>
        <div>
          <Label>Attachments : </Label>
        </div>
        <div className="grid grid-cols-4">
          {question.CbtQuizQuestionModule.map((module, index) => (
            <Dialog key={index}>
              <DialogTrigger>
                <Card className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center">
                        <ImageIcon type={fileExtensionFromBase64({ base64String: module.file }) as string} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="text-sm font-medium truncate">{fileGenerateFakeName({ ext: fileExtensionFromBase64({ base64String: module.file }) as string, index: index })}</p>
                          <Badge className="text-xs bg-muted text-muted-foreground">
                            {fileExtensionFromBase64({ base64String: module.file })?.toString().toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{fileFormatFileSize({ bytes: fileGetEstimatedSize({ base64: module.file }) })}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl h-[80vh] flex flex-col gap-4">
                <DialogTitle>
                  Attachment {index + 1}
                </DialogTitle>
                <DialogDescription>
                  File pendukung
                </DialogDescription>
                <div className="flex-1">
                  {["pdf", "txt", "html", "xml", "csv", "json", "jpg", "jpeg", "png", "gif", "webp", "svg"].includes(fileExtensionFromBase64({ base64String: module.file }) as string) ? (
                    <iframe
                      src={module.file}
                      frameBorder="0"
                      className="w-full h-full rounded-md border"
                    />
                  ) : ["mp4", "webm", "ogg"].includes(fileExtensionFromBase64({ base64String: module.file }) as string) ? (
                    <video controls className="w-full h-full rounded-md">
                      <source src={module.file} type={`video/${fileExtensionFromBase64({ base64String: module.file })}`} />
                    </video>
                  ) : null}
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>

      <RadioGroup
        value={selectedAnswer}
        onValueChange={(value) => onAnswerSelect(index, value)}
        className="space-y-3"
      >
        {question?.CbtQuizStudentAnswer?.map((option, index) => (
          <div
            key={index}
            className={`flex items-center space-x-2 rounded-lg border p-4 transition-colors ${selectedAnswer === option.id ? "border-primary bg-primary/5" : "hover:bg-gray-50"
              } ${""}`}
          >
            <RadioGroupItem value={option.id} id={`q${question.id}-${option.id}`} />
            <Label htmlFor={`q${question.id}-${option.id}`} className="flex-1 cursor-pointer text-base">
              <span className="font-medium mr-2">{index == 0 ? "A" : index == 1 ? "B" : index == 2 ? "C" : "D"}.</span>
              {option?.answer}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}

export default CbtQuizQuestionCard