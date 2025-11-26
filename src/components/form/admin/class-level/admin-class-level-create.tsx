import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { UseClassLevel } from "@/hooks/api/use-class-level"
import { CreateClassLevelSchemaType } from "@/interfaces/dto/class-level.dto"
import { Plus } from "lucide-react"

const AdminClassLevelCreate = () => {
  const {formCreate, createData} = UseClassLevel()

  const onSubmit = async (values: CreateClassLevelSchemaType) => {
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
          <DialogTitle>Buat Tingkatan Kelas Baru</DialogTitle>
        </DialogHeader>
        <CardDescription>
          Tambahkan tingkatan kelas baru untuk kebutuhan pembelajaran
        </CardDescription>
        <Form {...formCreate}>
          <form onSubmit={formCreate.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormField control={formCreate.control} name="title" render={({ field }) => (
              <FormItem>
                <FormLabel>Kelas <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Input type="text" placeholder="7" {...field} />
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

export default AdminClassLevelCreate
