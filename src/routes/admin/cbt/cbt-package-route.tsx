import { AdminCbtPackage } from "@/pages/admin/cbt/package/cbt-package"
import { Route, Routes } from "react-router-dom"

export const CbtPackageRoute = () => {
  return (
    <Route path="cbt-package/*" element={
        <Routes>
            <Route index element={<AdminCbtPackage />} />
        </Routes>
    } />
  )
}