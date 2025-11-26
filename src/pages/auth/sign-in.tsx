import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import CompanyLogo from "@/assets/images/icon/company.png"
import Building from "@/assets/images/page/bulding.jpg"
import AppProvider from "@/providers/app-provider"
import { randomQuote } from "@/data/quotes"
import { useEffect, useState } from "react"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, LoginSchemaType } from "@/interfaces/dto/login.dto"
import toast from "react-hot-toast"
import { jwtGetDecodedAccessToken, jwtSetAccessToken, jwtSetRefreshToken } from "@/lib/jwt"
import { AuthSignIn } from "@/api/auth"
import { RequiredStarMark } from "@/components/required-star-mark"
import OneClickButton from "@/components/button/one-click-button"

export default function SignIn() {
  const [dataQuote, setDataQuote] = useState<{ quote: string, author: string } | undefined>(undefined)

  const [submitted, setSubmitted] = useState<boolean>(false)

  const navigate = useNavigate()

  useEffect(() => {
    const data = randomQuote()
    setDataQuote(data)

    const decodedToken = jwtGetDecodedAccessToken()
    if(decodedToken){
      navigate(`/${decodedToken.role.toLowerCase()}/dashboard`)
    }
  }, [])

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: ""
    }
  })

  const onSubmit = async (values: LoginSchemaType) => {
    try {
      setSubmitted(true)

      const login = await AuthSignIn(values)

      jwtSetAccessToken({ token: login.data.access_token })
      jwtSetRefreshToken({ token: login.data.refresh_token })

      const decodedToken = jwtGetDecodedAccessToken()
      if (decodedToken?.role == "STUDENT") {
        navigate("/student/dashboard")
      } else if (decodedToken?.role == "TEACHER") {
        navigate("/teacher/dashboard")
      } else if (decodedToken?.role == "ADMIN") {
        navigate("/admin/dashboard")
      }

    } catch (error: any) {
      toast.error(error)
    } finally {
      setSubmitted(false)
    }
  }

  return (
    <AppProvider title="Sign In" usingTitle={false}>
      <div className="min-h-screen flex flex-col md:flex-row">
        <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-10 lg:p-16">
          <div className="w-full max-w-md space-y-8">
            <div className="flex flex-col space-y-2 text-center sm:text-left">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 mb-4"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Beranda
              </Link>
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={CompanyLogo}
                  alt="SMP Cahaya Harapan Logo"
                  width={40}
                  height={40}
                  className="rounded-sm p-1"
                />
                <h1 className="text-2xl font-bold">{import.meta.env.VITE_SCHOOL_NAME}</h1>
              </div>
              <h1 className="text-3xl font-bold">Masuk ke Akun Anda</h1>
              <p className="text-muted-foreground">
                Masukkan username dan password untuk mengakses Learning Management System
              </p>
            </div>

            <div className="space-y-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField control={form.control} name="username" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username <RequiredStarMark /></FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="rizwar21841" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="password" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password <RequiredStarMark /></FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="****" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="flex flex-row justify-between">
                    <div>
                      <Link
                        to="/auth/forgot-password"
                        className="text-sm font-medium text-blue-600 hover:text-blue-700"
                      >
                        Lupa password?
                      </Link>
                    </div>
                    <div>
                      <Link
                        to="/auth/sign-up"
                        className="text-sm font-medium text-blue-600 hover:text-blue-700"
                      >
                        Belum punya akun?
                      </Link>
                    </div>
                  </div>

                  <OneClickButton style="w-full bg-blue-600 hover:bg-blue-700" submitted={submitted}>
                    Masuk
                  </OneClickButton>
                  {/* <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Masuk
                  </Button> */}
                </form>
              </Form>
            </div>
          </div>
        </div>

        {/* Right side - img */}
        <div className="hidden md:flex md:flex-1 bg-blue-50 dark:bg-blue-950/30">
          <div className="relative w-full h-full">
            <img
              src={Building}
              alt="Learning Management System"
              className="object-cover w-full h-screen"
            />
            <div className="absolute inset-0 bg-blue-600/10 flex flex-col justify-end p-12">
              <div className="max-w-md text-blue-950 dark:text-white">
                <blockquote className="text-xl font-medium italic mb-4">
                  {dataQuote?.quote}
                </blockquote>
                <cite className="text-sm">— {dataQuote?.author}</cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppProvider>
  )
}

