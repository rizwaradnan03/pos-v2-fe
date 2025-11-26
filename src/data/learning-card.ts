import { ILearningCardData } from "@/interfaces/learning-card-interface";
import { BookOpen, CalendarClock, FileText, PenLine } from "lucide-react";

export const LearningCardData: ILearningCardData[] = [
  {
    title: "Kehadiran",
    type: "attendance",
    icon: CalendarClock,
    color: "bg-blue-100 text-blue-700",
    lightColor: "bg-blue-50"
  },
  {
    title: "Tugas",
    type: "submission",
    icon: FileText,
    color: "bg-green-100 text-green-700",
    lightColor: "bg-green-50"
  },
  {
    title: "Quiz",
    type: "quiz",
    icon: BookOpen,
    color: "bg-purple-100 text-purple-700",
    lightColor: "bg-purple-50"
  },
  {
    title: "Essay",
    type: "essay",
    icon: PenLine,
    color: "bg-amber-100 text-amber-700",
    lightColor: "bg-amber-50"
  },
];
