import { CheckCircle, Circle } from "lucide-react"

const FilledRuleMarks = () => {
    return (
        <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm">Sudah Terisi</span>
            </div>
            <div className="flex items-center gap-2">
                <Circle className="h-4 w-4 text-gray-400" />
                <span className="text-sm">Belum Terisi</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-primary"></div>
                <span className="text-sm">Soal Aktif</span>
            </div>
        </div>
    )
}

export default FilledRuleMarks
