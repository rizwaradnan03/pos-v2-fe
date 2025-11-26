import { CreateCourseEdition, FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndCompanySetupId, FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndClassId, FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndCompanySetupIdForManagePurpose, FetchFindManyCourseEditionIsActive, ManageManyCourseEditionAsAdmin } from "@/api/course-edition"
import { ISCourseEdition } from "@/interfaces/api/course-edition-api-interface"
import { CourseEditionSchemaType, manageCourseEditionAsAdminDto } from "@/interfaces/dto/course-edition.dto"
import { WebRefresh } from "@/lib/web"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Mata Pelajaran Edisi"
export const UseCourseEdition = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISCourseEdition[]>([])
    const [data, setData] = useState<ISCourseEdition | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [manage, setManage] = useState<manageCourseEditionAsAdminDto[]>([{ id: "", course: '', isUse: false }])

    const changeValue = ({ index, value }: { index: number, value: boolean }) => {
        setManage((prev) => prev.map((prevVal, indexPrev) => {
            if (indexPrev == index) {
                return { ...prevVal, isUse: value }
            }

            return prevVal
        }))
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyCourseEdition()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByAcademicYearIdAndClassLevelIdForManagePurpose = async ({ academicYearId, classLevelId, companySetupId }: { academicYearId: string, classLevelId: string, companySetupId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndCompanySetupIdForManagePurpose({ academicYearId: academicYearId, classLevelId: classLevelId, companySetupId: companySetupId })
            setManage(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByAcademicYearIdAndClassLevelIdAndCompanySetupId = async ({ academicYearId, classLevelId, companySetupId }: { academicYearId: string, classLevelId: string, companySetupId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndCompanySetupId({ academicYearId: academicYearId, classLevelId: classLevelId, companySetupId: companySetupId })
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyByAcademicYearIdAndClassLevelIdAndClassId = async ({ academicYearId, classLevelId, classId }: { academicYearId: string, classLevelId: string, classId: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCourseEditionByAcademicYearIdAndClassLevelIdAndClassId({ academicYearId: academicYearId, classLevelId: classLevelId, classId: classId })
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneById = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindOneCourseEdition({ id: id })
            // setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({ data }: { data: CourseEditionSchemaType }) => {
        try {
            setIsLoading(true)

            await CreateCourseEdition({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const manageData = async (e: React.FormEvent, { academicYearId, classLevelId, companySetupId }: { academicYearId: string, classLevelId: string, companySetupId: string }) => {
        try {
            e.preventDefault()

            setIsLoading(true)

            await ManageManyCourseEditionAsAdmin({ data: manage, academicYearId: academicYearId, classLevelId: classLevelId, companySetupId: companySetupId })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)

            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: CourseEditionSchemaType }) => {
        try {
            setIsLoading(true)

            // await UpdateCourseEdition({ id: id, data: data })

            toast.success(`Berhasil Mengubah Data ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const deleteData = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)
            console.log(id)
            // await DeleteCom({id: id, data: data})

            toast.success(`Berhasil Menghapus Data ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        if (findManyChoose == "FIND-MANY") {
            fetchFindMany()
        }
    }, [])

    return { datas, manage, data, isLoading, fetchFindMany, fetchFindManyByAcademicYearIdAndClassLevelIdAndCompanySetupId, fetchFindManyByAcademicYearIdAndClassLevelIdForManagePurpose, fetchFindManyByAcademicYearIdAndClassLevelIdAndClassId, fetchFindOneById, changeValue, createData, updateData, manageData, deleteData }
}