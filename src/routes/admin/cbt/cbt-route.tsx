import { AdminCbt } from "@/pages/admin/cbt/cbt"
import { Route, Routes } from "react-router-dom"
import { CbtBatchRoute } from "./cbt-batch-route"
import { AdminCbtOption } from "@/pages/admin/cbt/option"
import { CbtPackageRoute } from "./cbt-package-route"

export const CbtRoute = () => {
  return (
    <Route path="cbt/*" element={
      <Routes>
        <Route index element={<AdminCbt />} />

        <Route path=":cbtId/*" element={
          <Routes>
            <Route path="option/*" element={
              <Routes>
                <Route index element={<AdminCbtOption />} />
                {CbtBatchRoute()}
                {CbtPackageRoute()}
              </Routes>
            } />
          </Routes>
        } />
      </Routes>
    } />
  )
}