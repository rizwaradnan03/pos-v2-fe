import { BreadCrumbContext } from "@/contexts/breadcrumb-context"
import { useContext } from "react"
import toast from "react-hot-toast"

export const UseBreadCrumb = () => {
    const context = useContext(BreadCrumbContext)

    if(!context){
        toast.error("Use BreadCrumb Harus Berada Didalam Context Provider")
    }

    return {...context}
}