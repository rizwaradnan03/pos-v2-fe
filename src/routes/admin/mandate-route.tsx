import { Route } from "react-router-dom"

export const MandateRoute = () => {
  return (
    <Route path="mandate/*" element={
        <Route index path={""} />
    } />
  )
}