import OneClickButton from "@/components/button/one-click-button"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { UseCourseEdition } from "@/hooks/api/use-course-edition"
import { SquareChartGantt } from "lucide-react"
import { useEffect } from "react"

const AdminCourseEditionCreate = ({ academicYearId, classLevelId, companySetupId }: { academicYearId: string, classLevelId: string, companySetupId: string }) => {
    const {manage: modifiedCourse, changeValue, isLoading: isLoadingCourseEdition, fetchFindManyByAcademicYearIdAndClassLevelIdForManagePurpose, manageData} = UseCourseEdition()

    useEffect(() => {
        if(academicYearId && classLevelId){
            fetchFindManyByAcademicYearIdAndClassLevelIdForManagePurpose({academicYearId: academicYearId, classLevelId: classLevelId, companySetupId: companySetupId})
        }
    }, [academicYearId, classLevelId])

    const onSubmit = async (e: React.FormEvent) => {
        manageData(e, {academicYearId: academicYearId, classLevelId: classLevelId, companySetupId: companySetupId})
    }

    return (
        <Dialog>
            <DialogTrigger>
                <Button size={'sm'}>
                    <SquareChartGantt />
                    Manajemen
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Tentukan Mata Pelajaran</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                    Tentukan mata pelajaran untuk kebutuhan pembelajaran
                </DialogDescription>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    {modifiedCourse.map((course, index) => (
                        <div key={index} className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-muted transition-colors">
                            <div className="flex items-center gap-3">
                            <Checkbox checked={course.isUse} onCheckedChange={(e) => changeValue({index: index, value: e as boolean})} className="data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                            <Label className="text-sm font-medium cursor-pointer">
                                {course.course}
                            </Label>
                            </div>
                        </div>
                    ))}
                    <OneClickButton submitted={isLoadingCourseEdition} style="bg-custom-green hover:bg-custom-hovergreen">
                        Submit
                    </OneClickButton>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AdminCourseEditionCreate
