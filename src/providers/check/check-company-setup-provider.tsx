import toast from "react-hot-toast"
import { useNavigate, useParams } from "react-router-dom"
import { useEffect } from "react"

export const CheckCompanySetupProvider = ({ children }: { children: React.ReactNode }) => {
    const { companySetupId } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (!companySetupId) {
            toast.error("Harus memilih departemen terlebih dahulu!")
            navigate("/admin/management", { replace: true })
        }
    }, [companySetupId, navigate])

    if (!companySetupId) {
        return null
    }

    return <>{children}</>
}
