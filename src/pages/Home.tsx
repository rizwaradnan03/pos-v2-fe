import { Button } from "@/components/ui/button"
import { BookOpen, Users, Calendar, Award, BarChart3, MessageSquare } from "lucide-react"
import StudyLogo from "@/assets/images/page/study.jpg"
import ContactLogo from "@/assets/images/page/contact.jpg"
import AppProvider from "@/providers/app-provider"
import { Link } from "react-router-dom"
import { DefaultLayout } from "@/components/layouts/default-layout"

export default function Home() {
  return (
    <AppProvider title="Home" usingTitle={false}>
      <DefaultLayout>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-blue-50 dark:bg-blue-950/30">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                    {import.meta.env.VITE_SCHOOL_NAME} Learning Management System
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Platform pembelajaran digital yang memudahkan siswa, guru, dan orang tua dalam proses belajar
                    mengajar.
                  </p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button className="bg-blue-600 hover:bg-blue-700" size="lg" asChild>
                    <Link to="/auth/sign-in">Mulai Belajar</Link>
                  </Button>
                  {/* <Button className="bg-green-600 hover:bg-green-700" size="lg" asChild>
                    <Link to="/graduate-check">Cek Kelulusan</Link>
                  </Button> */}
                </div>
              </div>
              <div className="flex items-center justify-center mt-8 lg:mt-0">
                <img
                  src={StudyLogo}
                  width={550}
                  height={550}
                  alt="LMS Dashboard Preview"
                  className="rounded-xl object-cover max-w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-blue-100 dark:bg-blue-800/30 px-3 py-1 text-sm">
                  Fitur Unggulan
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                  Solusi Pembelajaran Digital Terlengkap
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  LMS {import.meta.env.VITE_SCHOOL_NAME} menyediakan berbagai fitur untuk mendukung proses belajar mengajar yang efektif
                  dan efisien.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              <div className="grid gap-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30 mx-auto">
                  <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Materi Digital</h3>
                <p className="text-muted-foreground">
                  Akses materi pelajaran dalam berbagai format: video, dokumen, presentasi, dan kuis interaktif.
                </p>
              </div>
              <div className="grid gap-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30 mx-auto">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Kelas Virtual</h3>
                <p className="text-muted-foreground">
                  Pembelajaran jarak jauh dengan fitur video conference, chat, dan kolaborasi real-time.
                </p>
              </div>
              <div className="grid gap-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30 mx-auto">
                  <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Jadwal Terintegrasi</h3>
                <p className="text-muted-foreground">
                  Kelola jadwal pelajaran, tugas, dan ujian dalam satu kalender yang terintegrasi.
                </p>
              </div>
              <div className="grid gap-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30 mx-auto">
                  <Award className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Sistem Penilaian</h3>
                <p className="text-muted-foreground">
                  Penilaian otomatis untuk tugas dan ujian dengan analisis hasil yang komprehensif.
                </p>
              </div>
              <div className="grid gap-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30 mx-auto">
                  <BarChart3 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Laporan Kemajuan</h3>
                <p className="text-muted-foreground">
                  Pantau perkembangan belajar siswa dengan laporan dan statistik yang mudah dipahami.
                </p>
              </div>
              <div className="grid gap-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30 mx-auto">
                  <MessageSquare className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Komunikasi</h3>
                <p className="text-muted-foreground">
                  Forum diskusi dan pesan pribadi untuk komunikasi antara siswa, guru, dan orang tua.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-blue-50 dark:bg-blue-950/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Apa Kata Mereka?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Dengarkan pengalaman dari siswa, guru, dan orang tua yang telah menggunakan LMS {import.meta.env.VITE_SCHOOL_NAME}.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src="/placeholder.svg?height=40&width=40"
                      width={40}
                      height={40}
                      alt="Avatar"
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold">Budi Santoso</h4>
                      <p className="text-sm text-muted-foreground">Siswa Kelas 8</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    "LMS ini sangat membantu saya dalam belajar. Materi pelajaran mudah diakses dan saya bisa belajar
                    kapan saja."
                  </p>
                </div>
              </div>
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src="/placeholder.svg?height=40&width=40"
                      width={40}
                      height={40}
                      alt="Avatar"
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold">Siti Rahayu</h4>
                      <p className="text-sm text-muted-foreground">Guru IPA</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    "Sebagai guru, LMS ini memudahkan saya dalam menyampaikan materi dan menilai tugas siswa secara
                    efisien."
                  </p>
                </div>
              </div>
              <div className="rounded-lg border bg-card p-6 shadow-sm md:col-span-2 lg:col-span-1">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src="/placeholder.svg?height=40&width=40"
                      width={40}
                      height={40}
                      alt="Avatar"
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold">Ahmad Hidayat</h4>
                      <p className="text-sm text-muted-foreground">Orang Tua Siswa</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    "Saya dapat memantau perkembangan belajar anak saya dengan mudah melalui LMS ini. Sangat membantu!"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                  Pertanyaan yang Sering Diajukan
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Temukan jawaban untuk pertanyaan umum tentang LMS {import.meta.env.VITE_SCHOOL_NAME}.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 grid-cols-1 md:grid-cols-2">
              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-bold">Bagaimana cara mendaftar di LMS?</h3>
                <p className="mt-2 text-muted-foreground">
                  Siswa akan mendapatkan akun dari pihak sekolah. Orang tua dapat mendaftar menggunakan kode akses yang
                  diberikan kepada siswa.
                </p>
              </div>
              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-bold">Apakah LMS dapat diakses melalui perangkat mobile?</h3>
                <p className="mt-2 text-muted-foreground">
                  Ya, LMS {import.meta.env.VITE_SCHOOL_NAME} dapat diakses melalui browser di smartphone atau tablet, dan juga tersedia
                  aplikasi mobile.
                </p>
              </div>
              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-bold">Bagaimana jika saya lupa password?</h3>
                <p className="mt-2 text-muted-foreground">
                  Anda dapat menggunakan fitur "Lupa Password" di halaman login atau menghubungi administrator sekolah
                  untuk bantuan.
                </p>
              </div>
              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-bold">Apakah orang tua dapat memantau aktivitas belajar anak?</h3>
                <p className="mt-2 text-muted-foreground">
                  Ya, orang tua memiliki akses ke dashboard khusus untuk memantau kemajuan belajar, nilai, dan kehadiran
                  anak.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-blue-600 text-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Siap Untuk Memulai?</h2>
                <p className="max-w-[900px] text-blue-100 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Bergabunglah dengan LMS {import.meta.env.VITE_SCHOOL_NAME} dan rasakan pengalaman belajar yang lebih baik.
                </p>
              </div>
              {/* <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                <Button className="bg-white text-blue-600 hover:bg-blue-50 w-full" size="lg" asChild>
                  <Link to="/register">Daftar Sekarang</Link>
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-blue-700 w-full"
                  size="lg"
                  asChild
                >
                  <Link to="/contact">Hubungi Kami</Link>
                </Button>
              </div> */}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Hubungi Kami</h2>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Jika Anda memiliki pertanyaan atau membutuhkan bantuan, jangan ragu untuk menghubungi kami.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5 text-blue-600 dark:text-blue-400"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold">Telepon</h3>
                      <p className="text-sm text-muted-foreground">{import.meta.env.VITE_SCHOOL_PHONE_NUMBER}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5 text-blue-600 dark:text-blue-400"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-sm text-muted-foreground">{import.meta.env.VITE_SCHOOL_EMAIL}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-800/30">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5 text-blue-600 dark:text-blue-400"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold">Alamat</h3>
                      <p className="text-sm text-muted-foreground">{import.meta.env.VITE_SCHOOL_ADDRESS}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center mt-8 lg:mt-0">
                <img
                  src={ContactLogo}
                  width={600}
                  height={400}
                  alt="School Building"
                  className="rounded-lg object-cover max-w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>
      </DefaultLayout>

    </AppProvider>
  )
}

