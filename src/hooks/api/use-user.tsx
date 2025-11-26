import { FetchFindManyActiveStudents, FetchFindManyActiveTeachers } from "@/api/dashboard"
import { CreateStudentIntroduction, CreateTeacherIntroduction, FetchFindOneUserById, FindManyActiveUserByRole } from "@/api/user"
import { ISUser } from "@/interfaces/api/user-api-interface"
import { CreateStudentIntroductionStudentDto, CreateStudentIntroductionTeacherDto } from "@/interfaces/dto/introduction.dto"
import { stringGetPassword, stringGetRandomUsername, stringGetUsername } from "@/lib/string"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import * as ExcelJS from "exceljs"
import { base64EncodeFileToBase64 } from "@/lib/base64"

type findManyChooseType = "FIND-MANY-STUDENT" | "FIND-MANY-TEACHER" | "FIND-MANY-ACTIVE-STUDENT" | "FIND-MANY-ACTIVE-TEACHER"

const purposeType = "Pengguna"
export const UseUser = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISUser[]>([])
    const [data, setData] = useState<ISUser | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [file, setFile] = useState<string | undefined>(undefined)
    const [studentRows, setStudentRows] = useState<CreateStudentIntroductionStudentDto[]>([])
    const [teacherRows, setTeacherRows] = useState<CreateStudentIntroductionTeacherDto[]>([])

    const onFileUploadStudent = async (e: any) => {
        const uploadedFile = e.target.files[0]

        const workBook = new ExcelJS.Workbook();
        const reader = new FileReader()

        reader.onload = async (event) => {
            const buffer: any = event.target?.result
            await workBook.xlsx.load(buffer)

            const workSheet = workBook.worksheets[0]
            let extracted: CreateStudentIntroductionStudentDto[] = []

            workSheet.eachRow((row, rowNumber) => {
                const values: any = row.values
                if (rowNumber > 1) {
                    const name = values[2].trim()

                    extracted.push({
                        nis: values[1].toString(),
                        username: stringGetUsername({ name: name, nis: values[1].toString() }),
                        password: stringGetPassword({ name: name }),
                        parentName: values[4],
                        address: values[5],
                        gender: values[3],
                        name: name
                    })
                }
            })

            setStudentRows(extracted)
        }
        
        reader.readAsArrayBuffer(uploadedFile)
        setFile(await base64EncodeFileToBase64({ file: uploadedFile }))
    }

    const onFileUploadTeacher = async (e: any) => {
        const uploadedFile = e.target.files[0]

        const workBook = new ExcelJS.Workbook();
        const reader = new FileReader()

        reader.onload = async (event) => {
            const buffer: any = event.target?.result
            await workBook.xlsx.load(buffer)

            const workSheet = workBook.worksheets[0]
            let extracted: CreateStudentIntroductionTeacherDto[] = []

            workSheet.eachRow((row, rowNumber) => {
                const values: any = row.values
                if (rowNumber > 1) {
                    const name = values[1].trim()

                    extracted.push({
                        username: stringGetRandomUsername({ name: name }),
                        password: stringGetPassword({ name: name }),
                        address: values[3],
                        gender: values[2],
                        name: name
                    })
                }
            })

            setTeacherRows(extracted)
        }

        reader.readAsArrayBuffer(uploadedFile)
        setFile(await base64EncodeFileToBase64({ file: uploadedFile }))
    }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            // const fetch = await FetchFindManyUser()
            // setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyTeacher = async () => {
        try {
            setIsLoading(true)

            const fetch = await FindManyActiveUserByRole({ role: "TEACHER" })
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyStudent = async () => {
        try {
            setIsLoading(true)

            const fetch = await FindManyActiveUserByRole({ role: "STUDENT" })
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyActiveTeacher = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyActiveTeachers()
            setDatas(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindManyActiveStudent = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyActiveStudents()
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

            const fetch = await FetchFindOneUserById({ id: id })
            setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createStudentIntroductionData = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            setIsLoading(true)

            await CreateStudentIntroduction({ data: studentRows })

            toast.success(`Berhasil Menambahkan Data Intro ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createTeacherIntroductionData = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            setIsLoading(true)

            await CreateTeacherIntroduction({ data: teacherRows })

            toast.success(`Berhasil Menambahkan Data Intro ${purposeType}`)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    // const createData = async ({ data }: { data: UserSchemaType }) => {
    //     try {
    //         setIsLoading(true)

    //         await CreateUser({ data: data })

    //         toast.success(`Berhasil Menambahkan Data ${purposeType}`)
    //     } catch (error: any) {
    //         toast.error(error)
    //     } finally {
    //         setIsLoading(false)
    //     }
    // }

    // const updateData = async ({ id, data }: { id: string, data: UserSchemaType }) => {
    //     try {
    //         setIsLoading(true)

    //         await UpdateUser({ id: id, data: data })

    //         toast.success(`Berhasil Mengubah Data ${purposeType}`)
    //     } catch (error: any) {
    //         toast.error(error)
    //     } finally {
    //         setIsLoading(false)
    //     }
    // }

    // const deleteData = async ({ id }: { id: string }) => {
    //     try {
    //         setIsLoading(true)
    //         console.log(id)
    //         // await DeleteCom({id: id, data: data})

    //         toast.success(`Berhasil Menghapus Data ${purposeType}`)
    //     } catch (error: any) {
    //         toast.error(error)
    //     } finally {
    //         setIsLoading(false)
    //     }
    // }

    useEffect(() => {
        if (findManyChoose == "FIND-MANY-TEACHER") {
            fetchFindManyTeacher()
        } else if (findManyChoose == "FIND-MANY-STUDENT") {
            fetchFindManyStudent()
        } else if (findManyChoose == "FIND-MANY-ACTIVE-TEACHER") {
            fetchFindManyActiveTeacher()
        } else if (findManyChoose == "FIND-MANY-ACTIVE-STUDENT") {
            fetchFindManyActiveStudent()
        }
    }, [])

    return { datas, data, file, studentRows, teacherRows, isLoading, setFile, onFileUploadStudent, onFileUploadTeacher, setStudentRows, setTeacherRows, fetchFindMany, fetchFindManyStudent, fetchFindManyTeacher, fetchFindManyActiveTeacher, fetchFindManyActiveStudent, fetchFindOneById, createStudentIntroductionData, createTeacherIntroductionData }
}