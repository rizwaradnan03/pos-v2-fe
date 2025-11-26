import { ISidebarItems } from "@/interfaces/sidebar-interface";
import { Computer, GraduationCap, Home, ShieldHalf } from "lucide-react";

const baseRole = "/teacher/";

export const teacherUrlItems: ISidebarItems[] = [
  {
    title: "Dashboard",
    url: baseRole + "dashboard",
    icon: Home,
    type: "item",
  },
  {
    title: "Kelas",
    url: baseRole + "class",
    icon: GraduationCap,
    type: "item",
  },
  {
    title: "Wali Kelas",
    url: baseRole + "home-room-teacher-class",
    icon: ShieldHalf,
    type: "item",
  },
  {
    title: "Computer Based Test",
    url: baseRole + "cbt",
    icon: Computer,
    type: "item",
  },
];
