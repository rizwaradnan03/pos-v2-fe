import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { UseCourse } from "@/hooks/api/use-course"
import { UpdateCourseSchemaType } from "@/interfaces/dto/course.dto"
import { Pen } from "lucide-react"
import { useEffect } from "react"

const AdminCourseEdit = ({ id }: { id: string }) => {
  const {formUpdate, fetchFindOneByIdForUpdatePurpose, updateData} = UseCourse()

  useEffect(() => {
    if (id) {
      fetchFindOneByIdForUpdatePurpose({id: id})
    }
  }, [id])

  const onSubmit = async (values: UpdateCourseSchemaType) => {
    await updateData({data: values, id: id})
  }

  return (
    <Dialog modal={false}>
      <DialogTrigger>
        <Button variant={'outline'} size={'sm'}>
          <Pen className="h-4 w-4 mr-1" />
          <span className="hidden sm:inline">Edit</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Ubah Mata Pelajaran</DialogTitle>
        </DialogHeader>
        <CardDescription>
          Ubah mata pelajaran untuk kebutuhan pembelajaran
        </CardDescription>
        <Form {...formUpdate}>
          <form onSubmit={formUpdate.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormField control={formUpdate.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Nama <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Bahasa Inggris" {...field} />
                </FormControl>
                <FormMessage />

              </FormItem>
            )} />

            <FormField control={formUpdate.control} name="isActive" render={({ field }) => (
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

export default AdminCourseEdit
