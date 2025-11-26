import CourseSwitcher from "@/components/switcher/course-switcher"
import {
  Sidebar as SidebarComponent,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { studentUrlItems } from "@/data/sidebar/student"
import { teacherUrlItems } from "@/data/sidebar/teacher"
import { adminUrlItems } from "@/data/sidebar/admin"
import type React from "react"
import { useEffect, useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import type { TReactNode } from "@/types/htmlType"
import { storageLocalStorageRemoveItem } from "@/lib/storage/local-storage"
import toast from "react-hot-toast"
import type { ISidebarItems } from "@/interfaces/sidebar-interface"
import { jwtClear, jwtGetDecodedAccessToken } from "@/lib/jwt"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, ChevronUp, User, LogOut, GraduationCap } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible"
import { storageSessionStorageClearItem } from "@/lib/storage/session-storage"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { ISMode } from "@/interfaces/api/mode-api-interface"
import { FetchMode, UpdateMode } from "@/api/mode"
import { UseBreadCrumb } from "@/hooks/context/use-breadcrumb"

interface LayoutProps {
  children: TReactNode
  role: "STUDENT" | "TEACHER" | "ADMIN" | "SUPER_ADMIN"
}

const Layout: React.FC<LayoutProps> = ({ children, role }) => {
  const {lists} = UseBreadCrumb()
  const [renderSidebar, setRenderSidebar] = useState<ISidebarItems[] | undefined>(undefined)
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    storageLocalStorageRemoveItem({ key: "access_token" })
    jwtClear()
    storageSessionStorageClearItem()
    toast.success("Anda Berhasil Logout!")
    navigate("/auth/sign-in")
  }

  // const handleNavigateAccount = () => {
  //   navigate(`/${role.toLowerCase()}/account`)
  // }

  useEffect(() => {
    const sidebarMap = {
      STUDENT: studentUrlItems,
      TEACHER: teacherUrlItems,
      ADMIN: adminUrlItems,
      SUPER_ADMIN: adminUrlItems,
    }

    setRenderSidebar(sidebarMap[role])
  }, [role])

  const isActiveRoute = (url: string) => {
    return location.pathname === url
  }

  const hasActiveChild = (children: ISidebarItems[]) => {
    return children.some((child) => child.url && isActiveRoute(child.url))
  }

  const renderMenuItem = (item: ISidebarItems, index: number) => {
    const hasChildren = item.child && item.child.length > 0
    const isActive = item.url ? isActiveRoute(item.url) : false
    const hasActiveChildren = hasChildren ? hasActiveChild(item.child!) : false

    if (hasChildren) {
      return (
        <Collapsible key={index} defaultOpen={hasActiveChildren} className="group/collapsible">
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton
                className="w-full justify-between hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                data-active={hasActiveChildren}
              >
                <div className="flex items-center gap-3">
                  {item.icon && <item.icon className="h-4 w-4 shrink-0" />}
                  <span className="truncate">{item.title}</span>
                </div>
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent className="transition-all duration-200 ease-in-out">
              <SidebarMenuSub>
                {item.child!.map((childItem, childIndex) => (
                  <SidebarMenuSubItem key={childIndex}>
                    <SidebarMenuSubButton asChild isActive={childItem.url ? isActiveRoute(childItem.url) : false}>
                      <Link to={childItem.url || "#"} className="flex items-center gap-3 px-3 py-2">
                        {childItem.icon && <childItem.icon className="h-4 w-4 shrink-0" />}
                        <span className="truncate">{childItem.title}</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      )
    }

    return (
      <SidebarMenuItem key={index}>
        <SidebarMenuButton asChild isActive={isActive}>
          <Link to={item.url || "#"} className="flex items-center gap-3 px-3 py-2">
            {item.icon && <item.icon className="h-4 w-4 shrink-0" />}
            <span className="truncate">{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  const renderSidebarHeader = () => {
    const isRoleWithCourse = role === "TEACHER" || role === "STUDENT"

    if (isRoleWithCourse) {
      return <CourseSwitcher />
    }

    const [mode, setMode] = useState<ISMode | undefined>(undefined)

    const fetchTheMode = async () => {
      try {
        const fetch = await FetchMode()

        setMode(fetch.data)
      } catch (error: any) {
        toast.error(error)
      }
    }

    useEffect(() => {
      if (role == "ADMIN") {
        fetchTheMode()
      }
    }, [])

    const handleChangeMode = async () => {
      try {
        if (!mode) {
          return toast.error("Harus memiliki mode!")
        }

        const updateMode = await UpdateMode()
        setMode(updateMode.data)

        toast.success("Berhasil mengubah mode!")
      } catch (error: any) {
        toast.error(error)
      }
    }

    return (
      <div className="flex flex-col">
        <div className="flex items-center gap-2 px-2 py-1">
          <GraduationCap className="h-6 w-6 text-primary" />
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold text-sidebar-foreground leading-tight">
              {import.meta.env.VITE_SCHOOL_NAME}
            </h1>
            <span className="text-xs text-primary font-medium">{import.meta.env.VITE_APP_NAME}</span>
          </div>
        </div>
        {jwtGetDecodedAccessToken()?.role == "ADMIN" && (
          <div>
            <Select
              value={mode?.type}
              defaultValue={mode?.type}
              onValueChange={() => handleChangeMode()}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih mode aplikasi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LEARNING">Pembelajaran</SelectItem>
                <SelectItem value="EXAM">Computer Based Test</SelectItem>
              </SelectContent>
            </Select>

          </div>
        )}
      </div>
    )
  }

  return (
    <SidebarProvider>
      <SidebarComponent variant="inset" className="border-r">
        <SidebarHeader className="border-b border-sidebar-border">{renderSidebarHeader()}</SidebarHeader>

        <SidebarContent className="gap-0">
          {renderSidebar && (
            <SidebarGroup className="px-0">
              <SidebarGroupContent>
                <SidebarMenu className="gap-1 px-2">
                  {renderSidebar.map((item, index) => renderMenuItem(item, index))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border">
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="w-full justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium truncate">{jwtGetDecodedAccessToken()?.username || "User"}</span>
                        <span className="text-xs text-sidebar-foreground/70 capitalize">{role.toLowerCase()}</span>
                      </div>
                    </div>
                    <ChevronUp className="h-4 w-4 shrink-0" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="end" className="w-56" sideOffset={4}>
                  {/* <DropdownMenuItem onClick={handleNavigateAccount} className="cursor-pointer">
                    <Settings className="h-4 w-4 mr-2" />
                    <span>Pengaturan Akun</span>
                  </DropdownMenuItem> */}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer text-destructive focus:text-destructive"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    <span>Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </SidebarComponent>

      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
          <div className="flex flex-row gap-5">
            <SidebarTrigger className="-ml-1" />
              {/* {} */}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <h2 className="text-lg font-semibold text-foreground">
              {import.meta.env.VITE_SCHOOL_NAME}
            </h2>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default Layout
