import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { UseCourse } from "@/hooks/api/use-course"
import { CreateCourseSchemaType } from "@/interfaces/dto/course.dto"
import { Plus } from "lucide-react"

const AdminCourseCreate = () => {
  const {formCreate, createData} = UseCourse()

  const onSubmit = async (values: CreateCourseSchemaType) => {
    await createData({data: values})
  }

  return (
    <Dialog>
      <DialogTrigger>
        <Button size={'sm'}>
          <Plus />
          Buat
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Buat Mata Pelajaran Baru</DialogTitle>
        </DialogHeader>
        <CardDescription>
          Tambahkan mata pelajaran baru untuk kebutuhan pembelajaran
        </CardDescription>
        <Form {...formCreate}>
          <form onSubmit={formCreate.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormField control={formCreate.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Nama <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Bahasa Inggris" {...field} />
                </FormControl>
                <FormMessage />

              </FormItem>
            )} />

            <FormField control={formCreate.control} name="isActive" render={({ field }) => (
              <FormItem>
                <FormLabel>Aktif <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={(e) => field.onChange(e)} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <Button type="submit" className="bg-custom-green hover:bg-custom-hovergreen">Submit</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default AdminCourseCreate
