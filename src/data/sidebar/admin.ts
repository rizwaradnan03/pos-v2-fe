import { ISidebarItems } from "@/interfaces/sidebar-interface";
import {
  Computer,
  Database,
  FolderKanban,
  Home,
  User,
} from "lucide-react";

const baseRole = "/admin/";

export const adminUrlItems: ISidebarItems[] = [
  {
    title: "Dashboard",
    url: baseRole + "dashboard",
    icon: Home,
    type: "item",
  },
  {
    title: "Data Master",
    url: "#",
    icon: Database,
    type: "item",
    child: [
      {
        title: "Setup Departemen",
        url: baseRole + "company-setup",
        type: "item",
      },
      {
        title: "Tahun Ajaran",
        url: baseRole + "academic-year",
        type: "item",
      },
      {
        title: "Mata Pelajaran",
        url: baseRole + "course",
      },
      {
        title: "Tingkat Kelas",
        url: baseRole + "class-level",
      },
      
    ],
  },

  {
    title: "Akun",
    url: "#",
    icon: User,
    type: "item",
    child: [
      {
        title: "Guru",
        url: baseRole + "account/teacher",
      },
      {
        title: "Murid",
        url: baseRole + "account/student",
      },
    ],
  },
  {
    title: "Manajemen",
    url: baseRole + "management",
    icon: FolderKanban,
    type: "item",
  },
  // {
  //   title: "Computer Based Test",
  //   url: baseRole + "cbt",
  //   icon: Computer,
  //   type: "item",
  // },
];
