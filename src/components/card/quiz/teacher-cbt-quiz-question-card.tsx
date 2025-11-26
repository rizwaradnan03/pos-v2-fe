import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { cbtQuizQuestionDto } from "@/interfaces/dto/cbt-quiz-question-dto";

const TeacherCbtQuizQuestionCard = ({
  question,
  index,
  selectedAnswer,
  onAnswerChange,
}: {
  question: cbtQuizQuestionDto;
  index: number;
  selectedAnswer: string;
  onAnswerChange: (
    type: "answer" | "isRight",
    value: any,
    questionIndex: number,
    answerIndex?: number
  ) => void;
}) => {
  return (
    <div className="space-y-4">
      <RadioGroup
        value={selectedAnswer}
        onValueChange={(value) => onAnswerChange("isRight", value, index)}
        className="space-y-3"
      >
        {question?.CbtQuizAnswer?.map((option, indexAnswer) => (
          <div className="flex flex-col lg:flex-row gap-4" key={indexAnswer}>
            <div className="w-full lg:w-1/4">
              <Textarea value={option.answer} onChange={(e) => onAnswerChange("answer", e.target.value, index, indexAnswer)} placeholder={`Jawaban Ke ${indexAnswer + 1}`} />
            </div>
            <div className="w-full lg:w-3/4">
              <div
                key={option.id}
                className={`flex items-center space-x-2 rounded-lg border p-4 transition-colors ${
                  Number(selectedAnswer) === indexAnswer
                    ? "border-primary bg-primary/5"
                    : "hover:bg-gray-50"
                } ${""}`}
              >
                <RadioGroupItem
                  value={indexAnswer.toString()}
                  id={`q${indexAnswer}-${option.id}`}
                />
                <Label
                  htmlFor={`q${question.id}-${option.id}`}
                  className="flex-1 cursor-pointer text-base"
                >
                  <span className="font-medium mr-2">
                    {indexAnswer == 0
                      ? "A"
                      : indexAnswer == 1
                      ? "B"
                      : indexAnswer == 2
                      ? "C"
                      : "D"}
                    .
                  </span>
                  {option?.answer}
                </Label>
              </div>
            </div>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default TeacherCbtQuizQuestionCard;
