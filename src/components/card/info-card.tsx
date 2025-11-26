import { Badge } from "../ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export const InfoCard = ({
  title,
  kelas,
  type,
  description
}: {
  title: string;
  kelas: string;
  type: "submission" | "quiz" | "submission" | "essay";
  description?: string
}) => {
  return (
    <Card className="border-t-4 border-t-blue-500 mb-6">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          <p>
            {description}
          </p>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-blue-500">
            {type == "submission"
              ? "Tugas"
              : type == "quiz"
              ? "Quiz"
              : type == "essay"
              ? "Essay"
              : null}
          </Badge>
          <Badge variant={"outline"}>Kelas {kelas}</Badge>
        </div>
      </CardContent>
    </Card>
  );
};