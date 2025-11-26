import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Check, ChevronsUpDown, GalleryVerticalEnd, BookOpen } from "lucide-react"
import { UseCourse } from "@/hooks/context/use-course"
import type { ISCourse } from "@/interfaces/api/course-api-interface"
import { cn } from "@/lib/utils"
import { useState } from "react"

const CourseSwitcher = () => {
  const { selectedCourse, setSelectedCourseHandler, courses } = UseCourse()
  const [isOpen, setIsOpen] = useState(false)

  const handleChangeCourse = ({ course }: { course: ISCourse }) => {
    if (!course || course.id === selectedCourse?.id) {
      return
    }

    if (setSelectedCourseHandler) {
      setSelectedCourseHandler(course)
      setIsOpen(false)
    }
  }

  // No courses available
  if (!courses || courses.length === 0) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <div className="flex items-center gap-3 px-3 py-2 text-sidebar-foreground/60">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-muted">
              <BookOpen className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Tidak ada kursus</p>
              <p className="text-xs text-sidebar-foreground/50">Belum ada kursus tersedia</p>
            </div>
          </div>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className={cn(
                "w-full justify-between transition-all duration-200",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
                "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
              )}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <GalleryVerticalEnd className="h-4 w-4" />
                </div>
                <div className="flex flex-col items-start min-w-0 flex-1">
                  <span className="font-semibold text-sm truncate w-full text-left">
                    {selectedCourse?.name || "Pilih Kursus"}
                  </span>
                  <span className="text-xs text-sidebar-foreground/60 truncate w-full text-left">
                    {courses.length} mata pelajaran
                  </span>
                </div>
              </div>
              <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50 transition-transform duration-200" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-[280px]"
            align="start"
            sideOffset={4}
          >
            <DropdownMenuLabel className="flex items-center gap-2 px-2 py-1.5">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="font-medium">Pilih Mata Pelajaran</span>
              <div className="ml-auto inline-flex items-center rounded-full border border-transparent bg-secondary text-secondary-foreground px-2.5 py-0.5 text-xs font-semibold">
                {courses.length}
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <div className="max-h-[320px] overflow-y-auto py-1">
              {courses.map((course, index) => {
                const isSelected = course.id === selectedCourse?.id

                return (
                  <DropdownMenuItem
                    key={course.id || index}
                    onSelect={() => handleChangeCourse({ course })}
                    className={cn(
                      "flex items-center gap-3 px-3 py-3 cursor-pointer transition-all duration-150",
                      "focus:bg-accent focus:text-accent-foreground rounded-md mx-1",
                      "hover:bg-accent/80 hover:text-accent-foreground",
                      isSelected && "bg-primary/10 text-primary border-l-2 border-primary ml-1 pl-2",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors",
                        isSelected
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-muted text-muted-foreground hover:bg-muted/80",
                      )}
                    >
                      {course.name?.charAt(0).toUpperCase() || "K"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "font-medium text-sm truncate",
                            isSelected ? "text-primary font-semibold" : "text-foreground",
                          )}
                        >
                          {course.name}
                        </span>
                        {isSelected && <Check className="h-4 w-4 text-primary shrink-0" />}
                      </div>
{/* 
                      {course.description && (
                        <p className="text-xs text-muted-foreground truncate mt-1 leading-relaxed">
                          {course.description}
                        </p>
                      )} */}
                    </div>
                  </DropdownMenuItem>
                )
              })}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

export default CourseSwitcher
