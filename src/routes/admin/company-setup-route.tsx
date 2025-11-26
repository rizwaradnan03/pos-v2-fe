import AdminCompanySetup from "@/pages/admin/company-setup/admin-company-setup"
import { Route, Routes } from "react-router-dom"

export const CompanySetup = () => {
  return (
    <Route path="company-setup/*" element={
        <Routes>
            <Route index element={<AdminCompanySetup />} />
        </Routes>
    } />
  )
}