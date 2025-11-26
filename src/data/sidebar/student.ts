import { ISidebarItems } from "@/interfaces/sidebar-interface";
import { Book, Computer, Home } from "lucide-react";

const baseRole = "/student/";

export const studentUrlItems: ISidebarItems[] = [
  {
    title: "Dashboard",
    url: baseRole + "dashboard",
    icon: Home,
    type: "item",
  },
  {
    title: "Kelas",
    url: baseRole + "class",
    icon: Book,
    type: "item",
  },
  {
    title: "Computer Based Test",
    url: baseRole + "cbt",
    icon: Computer,
    type: "item",
  },
];
