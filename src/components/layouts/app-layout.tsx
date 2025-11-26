import { TReactNode } from "@/types/htmlType";
import Layout from "./layout";

const AppLayout = ({
  children,
  role,
}: {
  children: TReactNode;
  role: "TEACHER" | "STUDENT" | "ADMIN" | "SUPER_ADMIN";
}) => {
  return (
    <div className="h-screen">
      <Layout role={role}>
        {children}
      </Layout>
    </div>
  );
};

export default AppLayout;
