import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog'
import { dateEpoch, dateFormattedDateWithTime } from '@/lib/date'
import { Check, Clock, XCircle } from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import toast from 'react-hot-toast'
import { jwtGetDecodedAccessToken } from '@/lib/jwt'
import { attendanceStudentUpdateSchema } from '@/interfaces/dto/attendance-student.dto'
import { ISAttendanceStudent } from '@/interfaces/api/attendance-student-api-interface'
import { UpdateAttendanceStudentByStudentId } from '@/api/attendance-student'

const AttendanceDialog = ({ selectedAttendanceStudent, isDialogOpen, setIsDialogOpen }: { selectedAttendanceStudent: ISAttendanceStudent, isDialogOpen: boolean, setIsDialogOpen: (value: boolean) => void }) => {

    const handleAttendanceSubmit = async () => {
        try {
            const decodedJwt = jwtGetDecodedAccessToken()

            const payload = {
                isPresent: true,
                studentId: decodedJwt?.id,
                attendanceId: selectedAttendanceStudent?.Attendance?.id
            } as attendanceStudentUpdateSchema

            await UpdateAttendanceStudentByStudentId(selectedAttendanceStudent?.id as string, payload)

            toast.success("Berhasil melakukan absensi!")

            window.location.reload()
        } catch (error: any) {
            toast.error(error.message)
        }
    }

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{selectedAttendanceStudent?.Attendance?.title}</DialogTitle>
                    <DialogDescription>
                        <div className="flex flex-col gap-4 mt-2">
                            <div className="text-sm text-muted-foreground space-y-1">
                                <p>
                                    <span className="font-semibold">Mulai:</span>{" "}
                                    {dateFormattedDateWithTime({
                                        dateValue: selectedAttendanceStudent?.Attendance?.startedAt,
                                    })}
                                </p>
                                <p>
                                    <span className="font-semibold">Selesai:</span>{" "}
                                    {dateFormattedDateWithTime({
                                        dateValue: selectedAttendanceStudent?.Attendance?.endedAt,
                                    })}
                                </p>
                            </div>

                            <div className="flex items-center justify-between border-t pt-4">
                                <span className="text-sm text-muted-foreground">Status Kehadiran</span>
                                <Badge
                                    variant="outline"
                                    className={`gap-1 px-3 py-1 ${selectedAttendanceStudent?.isPresent
                                        ? "bg-green-500 text-white"
                                        : Date.now() > dateEpoch({ dateValue: selectedAttendanceStudent?.Attendance?.endedAt })
                                            ? "bg-red-500 text-white"
                                            : "bg-yellow-500 text-white"
                                        }`}
                                >
                                    {selectedAttendanceStudent?.isPresent ? (
                                        <>
                                            <Check className="w-4 h-4" />
                                            Hadir
                                        </>
                                    ) : Date.now() > dateEpoch({ dateValue: selectedAttendanceStudent?.Attendance?.endedAt }) ? (
                                        <>
                                            <XCircle className="w-4 h-4" />
                                            Terlambat
                                        </>
                                    ) : (
                                        <>
                                            <Clock className="w-4 h-4" />
                                            Belum Absen
                                        </>
                                    )}
                                </Badge>
                            </div>

                            {Date.now() < dateEpoch({ dateValue: selectedAttendanceStudent?.Attendance?.endedAt }) && selectedAttendanceStudent?.isPresent == false && (
                                <div className="mt-4 flex justify-end">
                                    <Button onClick={() => handleAttendanceSubmit()}>Lakukan Absensi</Button>
                                </div>
                            )}
                        </div>
                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default AttendanceDialog