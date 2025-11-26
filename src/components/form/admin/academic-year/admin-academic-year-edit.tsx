import { UpdateAcademicYear, FetchFindOneAcademicYear } from "@/api/academic-year"
import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { UseAcademicYear } from "@/hooks/api/use-academic-year"
import { ISAcademicYear } from "@/interfaces/api/academic-year-api-interface"
import { UpdateAcademicYearSchemaType } from "@/interfaces/dto/academic-year.dto"
import { cn } from "@/lib/utils"
import { WebRefresh } from "@/lib/web"
import { format } from "date-fns"
import { CalendarIcon, Pen } from "lucide-react"
import { useEffect } from "react"
import toast from "react-hot-toast"

const AdminAcademicYearEdit = ({ id }: { id: string }) => {
    const {formUpdate} = UseAcademicYear()

    const fetchData = async () => {
        try {
            const { data }: { data: ISAcademicYear } = await FetchFindOneAcademicYear({ id: id })

            formUpdate.reset({
                title: data.title,
                startedAt: new Date(data.startedAt),
                endedAt: new Date(data.endedAt),
            })
        } catch (error: any) {
            toast.error(error)
        }
    }

    useEffect(() => {
        if (id) {
            fetchData()
        }
    }, [id])

    const onSubmit = async (values: UpdateAcademicYearSchemaType) => {
        try {
            await UpdateAcademicYear({id: id, data: values })

            toast.success("Berhasil mengubah tahun ajaran!")

            WebRefresh()
        } catch (error: any) {
            toast.error(error)
        }
    }

    return (
        <Dialog modal={false}>
            <DialogTrigger>
                <Button variant={'outline'} size={'sm'} onClick={() => { }}>
                    <Pen className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Edit</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Ubah Tahun Ajaran</DialogTitle>
                </DialogHeader>
                <CardDescription>
                    Ubah tahun ajaran baru untuk kebutuhan pembelajaran
                </CardDescription>
                <Form {...formUpdate}>
                    <form onSubmit={formUpdate.handleSubmit(onSubmit)} className="flex flex-col gap-4">
                        <FormField control={formUpdate.control} name="title" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Judul <RequiredStarMark /> </FormLabel>
                                <FormControl>
                                    <Input type="text" placeholder="2025 - 2026" {...field} />
                                </FormControl>
                                <FormMessage />

                            </FormItem>
                        )} />

                        <FormField
                            control={formUpdate.control}
                            name="startedAt"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>
                                        Mulai <RequiredStarMark />
                                    </FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant={"outline"}
                                                    className={cn(
                                                        "w-full pl-3 text-left font-normal",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value ? (
                                                        format(field.value, "PPP")
                                                    ) : (
                                                        <span>Pick a date</span>
                                                    )}
                                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={(date) => field.onChange(date)}
                                                disabled={(date) => date < new Date()}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={formUpdate.control}
                            name="endedAt"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>
                                        Selesai <RequiredStarMark />
                                    </FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant={"outline"}
                                                    className={cn(
                                                        "w-full pl-3 text-left font-normal",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value ? (
                                                        format(field.value, "PPP")
                                                    ) : (
                                                        <span>Pick a date</span>
                                                    )}
                                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={(date) => field.onChange(date)}
                                                disabled={(date) => date < new Date()}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" className="bg-custom-green hover:bg-custom-hovergreen">Submit</Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

export default AdminAcademicYearEdit
