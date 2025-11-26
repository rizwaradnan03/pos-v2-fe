import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { UseUser } from "@/hooks/api/use-user";
import AppProvider from "@/providers/app-provider";
import { User } from "lucide-react";
import { Link } from "react-router-dom";

export const AdminDashboard = () => {
  const { datas: dataActiveStudents } = UseUser({ findManyChoose: 'FIND-MANY-ACTIVE-STUDENT' })
  const { datas: dataActiveTeachers } = UseUser({ findManyChoose: 'FIND-MANY-ACTIVE-TEACHER' })

  return (
    <AppProvider usingTitle={true} title="Dashboard">
      <div className="w-full bg-white rounded-sm p-4">
        <div className="grid grid-rows-1 sm:grid-cols-4 gap-4">
          <Link to={"/admin/account/teacher"}>
            <Card className="w-full bg-blue-600 text-white rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle>
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white bg-opacity-20 rounded-full">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">Guru Aktif</h2>
                      <p className="text-2xl font-bold">
                        {dataActiveTeachers?.length}
                      </p>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
            </Card>
          </Link>
          <Link to={"/admin/account/student"}>
            <Card className="w-full bg-green-600 text-white rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle>
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white bg-opacity-20 rounded-full">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">Murid Aktif</h2>
                      <p className="text-2xl font-bold">
                        {dataActiveStudents?.length}
                      </p>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </AppProvider>
  );
};
