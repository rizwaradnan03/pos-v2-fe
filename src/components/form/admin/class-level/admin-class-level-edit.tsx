import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { UseClassLevel } from "@/hooks/api/use-class-level"
import { UpdateClassLevelSchemaType } from "@/interfaces/dto/class-level.dto"
import { Pen } from "lucide-react"
import { useEffect } from "react"

const AdminClassLevelEdit = ({ id }: { id: string }) => {
  const {formUpdate, updateData, fetchFindOneByIdForUpdatePurpose} = UseClassLevel()

  useEffect(() => {
    if (id) {
      fetchFindOneByIdForUpdatePurpose({id: id})
    }
  }, [id])

  const onSubmit = async (values: UpdateClassLevelSchemaType) => {
    await updateData({data: values, id: id})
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
          <DialogTitle>Ubah Tingkatan Kelas</DialogTitle>
        </DialogHeader>
        <CardDescription>
          Ubah tingkatan kelas baru untuk kebutuhan pembelajaran
        </CardDescription>
        <Form {...formUpdate}>
          <form onSubmit={formUpdate.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormField control={formUpdate.control} name="title" render={({ field }) => (
              <FormItem>
                <FormLabel>Kelas <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Input type="text" placeholder="2025 - 2026" {...field} />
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

export default AdminClassLevelEdit
