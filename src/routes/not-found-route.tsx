import NotFound from "@/pages/error/not-found";
import { Route } from "react-router-dom";

const NotFoundRoute = () => {
  return <Route path="*" element={<NotFound />} />;
};

export default NotFoundRoute;
