import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Link } from "react-router-dom"
import CompanyLogo from "@/assets/images/icon/logo.png"
import StudyLogo from "@/assets/images/page/study.jpg"
import ContactLogo from "@/assets/images/page/contact.jpg"
import { Button } from "../ui/button"
import { Menu } from "lucide-react"

export const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background"
        style={{ backgroundColor: "#2C2B5E" }}
      >
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-6 md:gap-10">
            <Link to="/" className="flex items-center space-x-2">
              <img
                src={CompanyLogo}
                alt="{import.meta.env.VITE_SCHOOL_NAME} Logo"
                width={140}
                height={140}
                className="rounded-sm p-1"
              />
              {/* <span className="inline-block font-bold">{import.meta.env.VITE_SCHOOL_NAME}</span> */}
            </Link>
            <nav className="hidden gap-6 md:flex">
              <Link
                to="/"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Beranda
              </Link>
              <Link
                to="/graduate-check"
                className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Cek Kelulusan
              </Link>
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <SheetHeader className="mb-4">
                    <SheetTitle>{import.meta.env.VITE_SCHOOL_NAME}</SheetTitle>
                    <SheetDescription>Learning Management System</SheetDescription>
                  </SheetHeader>
                  <nav className="flex flex-col gap-4">
                    <Link to="#features" className="flex items-center text-sm font-medium">
                      Fitur
                    </Link>
                    <Link to="#testimonials" className="flex items-center text-sm font-medium">
                      Testimoni
                    </Link>
                    <Link to="#faq" className="flex items-center text-sm font-medium">
                      FAQ
                    </Link>
                    <Link to="#contact" className="flex items-center text-sm font-medium">
                      Kontak
                    </Link>
                    <Separator className="my-2" />
                    <Link to="/auth/sign-in" className="flex items-center text-sm font-medium">
                      Login
                    </Link>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
            <nav className="hidden md:flex items-center space-x-2">
              <Button variant="outline" asChild>
                <Link to="/auth/sign-in">Login</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="w-full border-t bg-background">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <img
              src={CompanyLogo}
              alt="{import.meta.env.VITE_SCHOOL_NAME} Logo"
              width={32}
              height={32}
              className="rounded-sm p-1"
            />
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              &copy; {new Date().getFullYear()} {import.meta.env.VITE_SCHOOL_NAME} Managed by {import.meta.env.VITE_COMPANY_NAME}. Hak Cipta Dilindungi.
            </p>
          </div>
          <div className="flex gap-4">
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground">
              Kebijakan Privasi
            </Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-foreground">
              Syarat dan Ketentuan
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
