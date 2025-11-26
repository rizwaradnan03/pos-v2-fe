import { CreateCompanySetup, FetchFindManyCompanySetup, FetchFindOneCompanySetup, UpdateCompanySetup } from "@/api/company-setup"
import { ISCompanySetup } from "@/interfaces/api/company-setup-api-interface"
import { createCompanySetup, CreateCompanySetupSchemaType, updateCompanySetup, UpdateCompanySetupSchemaType } from "@/interfaces/dto/company-setup.dto"
import { fileFetchFileAsBase64FromWebUrl } from "@/lib/base64"
import { WebRefresh } from "@/lib/web"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

type findManyChooseType = "FIND-MANY"

const purposeType = "Departemen"
export const UseCompanySetup = ({ findManyChoose }: { findManyChoose?: findManyChooseType } = {}) => {
    const [datas, setDatas] = useState<ISCompanySetup[]>([])
    const [data, setData] = useState<ISCompanySetup | undefined>(undefined)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const formCreate = useForm<CreateCompanySetupSchemaType>({
        resolver: zodResolver(createCompanySetup),
        defaultValues: {
            name: "",
            latitude: "",
            longitude: "",
            logo: "",
            branch: "",
            address: "",
            countToGraduate: 3
        },
    });

    const formUpdate = useForm<UpdateCompanySetupSchemaType>({
        resolver: zodResolver(updateCompanySetup),
        defaultValues: {
            name: "",
            latitude: "",
            longitude: "",
            logo: "",
            branch: "",
            address: "",
            countToGraduate: 3
        },
    });

    // const [createValue, setCreateValue] = useState<CreateCompanySetupSchemaType>({ address: "", branch: "", latitude: "", logo: "", longitude: "", name: "" })
    // const [updateValue, setUpdateValue] = useState<UpdateCompanySetupSchemaType>({ address: "", branch: "", latitude: "", logo: "", longitude: "", name: "" })

    // const changeValue = async ({ type, key, value }: { type: "create" | "update", key: keyof CreateCompanySetupSchemaType | keyof UpdateCompanySetupSchemaType, value: any }) => {
    //     if (key == "logo") {
    //         const file = value.target.files?.[0];
    //         if (file) {
    //             value = await base64EncodeFileToBase64({
    //                 file: file,
    //             })
    //         }
    //     }

    //     if (type == "create") {
    //         setCreateValue({ ...createValue, [key]: value })
    //     } else if (type == "update") {
    //         setUpdateValue({...updateValue, [key]: value})
    //     }
    // }

    const fetchFindMany = async () => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindManyCompanySetup()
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

            const fetch = await FetchFindOneCompanySetup({ id: id })
            setData(fetch.data)
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const fetchFindOneByIdForManagePurpose = async ({ id }: { id: string }) => {
        try {
            setIsLoading(true)

            const fetch = await FetchFindOneCompanySetup({ id: id })
            const data: ISCompanySetup = fetch.data;

            formUpdate.reset({
                ...data,
                logo:
                    ((await fileFetchFileAsBase64FromWebUrl({
                        fileUrl: data.logo,
                    })) as string) ?? "",
            });
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const createData = async ({data}: {data: CreateCompanySetupSchemaType}) => {
        try {
            setIsLoading(true)
            await CreateCompanySetup({ data: data })

            toast.success(`Berhasil Menambahkan Data ${purposeType}`)
            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const updateData = async ({ id, data }: { id: string, data: UpdateCompanySetupSchemaType}) => {
        try {
            setIsLoading(true)
            await UpdateCompanySetup({ id: id, data: data })

            toast.success(`Berhasil Mengubah Data ${purposeType}`)
            WebRefresh()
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

    return { datas, data, isLoading, formCreate, formUpdate, fetchFindMany, fetchFindOneById, fetchFindOneByIdForManagePurpose, createData, updateData, deleteData }
}