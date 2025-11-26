import AppProvider from "@/providers/app-provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, User, GraduationCap } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { ISPersonalInformation } from "@/interfaces/api/personal-information-api-interface"
import { personalInformationSchema, PersonalInformationSchemaType } from "@/interfaces/dto/personal-information.dto"
import { Link } from "react-router-dom"
import { CheckByNis } from "@/api/personal-information"

const StudentSignUp = () => {
    const [currentStep, setCurrentStep] = useState<number>(1)
    const [personalInformation, setPersonalInformation] = useState<ISPersonalInformation | undefined>(undefined)

    // const [nisSubmitted, setNisSubmitted] = useState<boolean>(false)

    const formValidate = useForm<PersonalInformationSchemaType>({
        resolver: zodResolver(personalInformationSchema),
        defaultValues: {
            nis: ""
        }
    })

    const onNisCheck = async (values: PersonalInformationSchemaType) => {
        try {
            const validate = await CheckByNis({ data: values })

            if (validate.data) {
                setPersonalInformation(validate.data)
            }

            setCurrentStep(currentStep + 1)
        } catch (error: any) {
            toast.error(error)
        }
    }

    return (
        <AppProvider title="Pendaftaran Murid" usingTitle={false}>
            <div className="flex items-center justify-center h-screen">

                <Card className="w-full max-w-md">
                    <CardHeader className="text-center">
                        <div className="mx-auto mb-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <CardTitle className="text-2xl font-bold">{currentStep === 1 ? "Verifikasi NIS" : "Buat Akun LMS"}</CardTitle>
                        <CardDescription>
                            {currentStep === 1
                                ? "Masukkan NIS Anda untuk memulai proses pendaftaran"
                                : "Lengkapi data untuk membuat akun LMS Anda"}
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        {/* Progress Indicator */}
                        <div className="flex items-center justify-center mb-6">
                            <div className="flex items-center space-x-4">
                                <div
                                    className={`flex items-center justify-center w-8 h-8 rounded-full ${currentStep >= 1 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                                        }`}
                                >
                                    {currentStep > 1 ? <CheckCircle className="w-4 h-4" /> : "1"}
                                </div>
                                <div className={`w-12 h-0.5 ${currentStep >= 2 ? "bg-blue-600" : "bg-gray-200"}`} />
                                <div
                                    className={`flex items-center justify-center w-8 h-8 rounded-full ${currentStep >= 2 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                                        }`}
                                >
                                    2
                                </div>
                            </div>
                        </div>

                        {currentStep === 1 && (
                            <Form {...formValidate}>
                                <form onSubmit={formValidate.handleSubmit(onNisCheck)} className="space-y-4">
                                    <div className="space-y-2">
                                        <FormField control={formValidate.control} name="nis" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel htmlFor="nis">Nomor Induk Siswa (NIS)</FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                                        <Input
                                                            type="text"
                                                            inputMode="numeric"
                                                            placeholder="Contoh: 2021110001"
                                                            className="pl-10"
                                                            {...field}
                                                        />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                                {/* <p className="text-sm text-gray-500">Masukkan NIM 10 digit yang terdaftar di sistem akademik</p> */}
                                            </FormItem>
                                        )} />

                                    </div>

                                    {/* <OneClickButton submitted={nisSubmitted} style="w-full">
                                        Verifikasi
                                    </OneClickButton> */}
                                    {/* <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading ? "Memverifikasi..." : "Verifikasi NIM"}
                                </Button> */}
                                </form>
                            </Form>

                        )}

                        {currentStep === 2 && (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                                <div className="flex items-center mb-2">
                                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                                    <span className="text-sm font-medium text-green-800">Data Siswa Terverifikasi</span>
                                </div>
                                <div className="text-sm text-green-700">
                                    <p>
                                        <strong>NIS:</strong> {personalInformation?.nis}
                                    </p>
                                </div>
                            </div>
                            // <Form {...formCreate}>
                            //     <form onSubmit={formCreate.handleSubmit(onStudentSignUp)} className="space-y-4">
                            //         {/* Data Mahasiswa (Read-only) */}


                            //         <div className="space-y-2">
                            //             <FormField control={formCreate.control} name="username" render={({ field }) => (
                            //                 <FormItem>
                            //                     <FormLabel>Username</FormLabel>
                            //                     <FormControl>
                            //                         <div className="relative">
                            //                             <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            //                             <Input
                            //                                 type="text"
                            //                                 className="pl-10"
                            //                                 placeholder="john129871"
                            //                                 {...field}
                            //                             />
                            //                         </div>
                            //                     </FormControl>
                            //                     <FormMessage />
                            //                 </FormItem>
                            //             )} />

                            //         </div>

                            //         <div className="space-y-2">
                            //             <FormField control={formCreate.control} name="password" render={({ field }) => (
                            //                 <FormItem>
                            //                     <FormLabel>Password</FormLabel>
                            //                     <FormControl>
                            //                         <div className="relative">
                            //                             <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            //                             <Input
                            //                                 type="text"
                            //                                 className="pl-10"
                            //                                 placeholder="12345678"
                            //                                 {...field}
                            //                             />
                            //                         </div>
                            //                     </FormControl>
                            //                     <FormMessage />
                            //                 </FormItem>
                            //             )} />
                            //         </div>

                            //         {/* <div className="space-y-2">
                            //             <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                            //             <div className="relative">
                            //                 <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            //                 <Input
                            //                     id="confirmPassword"
                            //                     type="password"
                            //                     placeholder="Ulangi password"
                            //                     value={formData.confirmPassword}
                            //                     onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                            //                     className="pl-10"
                            //                     required
                            //                 />
                            //             </div>
                            //         </div> */}

                            //         {/* <div className="flex space-x-3">
                            //             <Button
                            //                 type="button"
                            //                 variant="outline"
                            //                 onClick={() => setCurrentStep(1)}
                            //                 className="flex-1"
                            //                 disabled={isLoading}
                            //             >
                            //                 Kembali
                            //             </Button>
                            //             <Button type="submit" className="flex-1" disabled={isLoading}>
                            //                 {isLoading ? "Membuat Akun..." : "Buat Akun"}
                            //             </Button>
                            //         </div> */}
                            //     </form>
                            // </Form>
                        )}

                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Sudah punya akun?{" "}
                                <Link to="/auth/sign-in" className="text-blue-600 hover:underline font-medium">
                                    Login di sini
                                </Link>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppProvider>
    )
}

export default StudentSignUp
