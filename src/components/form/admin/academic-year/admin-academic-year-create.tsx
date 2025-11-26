import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTriggerp } from "@/components/ui/popover"
import { UseAcademicYear } from "@/hooks/api/use-academic-year"
import { CreateAcademicYearSchemaType } from "@/interfaces/dto/academic-year.dto"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { CalendarIcon, Plus } from "lucide-react"

const AdminAcademicYearCreate = () => {
  const {formCreate, createData} = UseAcademicYear()

  const onSubmit = async (values: CreateAcademicYearSchemaType) => {
    await createData({data: values})
  }

  return (
    <Dialog modal={false}>
      <DialogTrigger>
        <Button size={'sm'}>
          <Plus />
          Buat
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Buat Tahun Ajaran Baru</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          Tambahkan tahun ajaran baru untuk kebutuhan pembelajaran
        </DialogDescription>
        <Form {...formCreate}>
          <form onSubmit={formCreate.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormField control={formCreate.control} name="title" render={({ field }) => (
              <FormItem>
                <FormLabel>Judul <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Input type="text" placeholder="2025 - 2026" {...field} />
                </FormControl>
                <FormMessage />

              </FormItem>
            )} />

            <FormField
              control={formCreate.control}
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
              control={formCreate.control}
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

export default AdminAcademicYearCreate
