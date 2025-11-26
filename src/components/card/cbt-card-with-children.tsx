import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Book } from "lucide-react";

const CbtCardWithChildren = ({
  course,
  academicYear,
  classLevel,
  packageName,
  children,
}: {
  course: string,
  academicYear: string,
  classLevel: string,
  packageName: string,
  children?: React.ReactNode;
}) => {
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-orange-500",
    "bg-red-500",
    "bg-emerald-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-yellow-500",
    "bg-teal-500",
    "bg-cyan-500",
    "bg-rose-500",
  ];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  return (
    <Card className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="p-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-14 h-14 rounded-lg ${randomColor} flex items-center justify-center text-white text-2xl font-bold shadow-md`}
            >
              <Book />
            </div>
            <div>
              <CardTitle className="text-xl font-semibold text-gray-800">
                {packageName}
              </CardTitle>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="p-2 pt-0 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-base text-gray-600">Tahun Ajaran:</span>
            <Badge
              variant="outline"
              className="bg-zinc-100 text-zinc-700 border-zinc-300"
            >
              {academicYear}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-base text-gray-600">Mata Pelajaran:</span>
            <Badge
              variant="outline"
              className="bg-slate-100 text-slate-700 border-slate-300"
            >
              {course}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-base text-gray-600">Tingkatan Kelas:</span>
            <Badge
              variant="outline"
              className="bg-zinc-100 text-zinc-700 border-zinc-300"
            >
              {classLevel}
            </Badge>
          </div>
        </div>
        {children && (
          children
        )}
      </CardContent>
    </Card>
  );
};

export default CbtCardWithChildren;
