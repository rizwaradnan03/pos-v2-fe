import { ManageClassCourse } from "@/api/class-course"
import { FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndClassId } from "@/api/course-edition"
import { FindManyActiveUserByRole } from "@/api/user"
import OneClickButton from "@/components/button/one-click-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ISClass } from "@/interfaces/api/class-api-interface"
import { ISUser } from "@/interfaces/api/user-api-interface"
import { manageCourseDition } from "@/interfaces/dto/course-edition.dto"
import { WebRefresh } from "@/lib/web"
import { Book } from "lucide-react"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const AdminManageClassCourse = ({ academicYearId, classs }: { academicYearId: string, classs: ISClass }) => {
    const [teachers, setTeachers] = useState<ISUser[]>([])
    const [manageCourseEdition, setManageCourseDition] = useState<manageCourseDition[]>([])
    const [dialogOpen, setDialogOpen] = useState<boolean>(false)

    const [submitted, setSubmitted] = useState<boolean>(false)

    const fetchData = async () => {
        try {
            const fetchClassCourse = await FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndClassId({ academicYearId: academicYearId as string, classLevelId: classs.classLevelId, classId: classs.id })
            setManageCourseDition(fetchClassCourse.data)

            const fetchTeacher = await FindManyActiveUserByRole({role: "TEACHER"})
            setTeachers(fetchTeacher.data)
        } catch (error: any) {
            toast.error(error)
        }
    }

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            setSubmitted(true)

            await ManageClassCourse({ classId: classs.id as string, data: manageCourseEdition })
            toast.success("Berhasil memanage mata pelajaran")

            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setSubmitted(false)
        }
    }

    useEffect(() => {
        if (dialogOpen) {
            fetchData()
        }
    }, [dialogOpen, academicYearId, classs])

    const onCheckedChange = (index: number, value: boolean) => {
        setManageCourseDition((prev) => prev.map((prevVal, indexOfPrev) => {
            if (indexOfPrev == index) {
                return { ...prevVal, isUse: value }
            }

            return prevVal
        }))
    }

    const onSelectChange = (index: number, value: string) => {
        setManageCourseDition((prev) => prev.map((prevVal, indexOfPrev) => {
            if (indexOfPrev == index) {
                return { ...prevVal, teacherId: value }
            }

            return prevVal
        }))
    }

    return (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger>
                <Button variant={'outline'} size={'sm'} >
                    <Book className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Mata Pelajaran</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[445px]">
                <DialogHeader>
                    <DialogTitle>Manajemen Mata Pelajaran</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    Manajemen mata pelajaran untuk kelas
                </DialogDescription>

                <form onSubmit={onSubmit}>
                    <div className="space-y-3">
                        {manageCourseEdition.map((courseEdition, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-muted transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        checked={courseEdition.isUse}
                                        onCheckedChange={(e) => onCheckedChange(index, e as boolean)}
                                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                    />
                                    <Label className="text-sm font-medium cursor-pointer">
                                        {courseEdition.course}
                                    </Label>
                                </div>

                                <Select value={courseEdition.teacherId as string} defaultValue={courseEdition.teacherId as string} disabled={courseEdition.isUse ? false : true} onValueChange={(e) => onSelectChange(index, e) }>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih pengajar" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {teachers.map((teacher) => (
                                            <SelectItem value={teacher.id}>{teacher.PersonalInformation?.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        ))}

                        <OneClickButton
                            submitted={submitted}
                            style="bg-custom-green hover:bg-custom-hovergreen w-full"
                        >
                            Simpan
                        </OneClickButton>
                    </div>
                </form>


            </DialogContent>
        </Dialog>
    )
}

export default AdminManageClassCourse
