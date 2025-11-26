import { ANotFoundPage } from "@/lib/assets"
import { useEffect } from "react"
import toast from "react-hot-toast"

const NotFound = () => {

  useEffect(() => {
    toast.error("Halaman yang anda cari tidak ditemukan!")
  }, [])

  return (
    <div className="w-full">
      <img src={ANotFoundPage} alt="Page Not Found" className="w-full h-screen" />
    </div>
  )
}

export default NotFound