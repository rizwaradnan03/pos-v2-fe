import OneClickButton from "@/components/button/one-click-button"
import { RequiredStarMark } from "@/components/required-star-mark"
import { Button } from "@/components/ui/button"
import { CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { UseClass } from "@/hooks/api/use-class"
import { UseClassLevel } from "@/hooks/api/use-class-level"
import { CreateClassSchemaType } from "@/interfaces/dto/class.dto"
import { Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const AdminClassCreate = () => {
  const [submitted, setSubmitted] = useState<boolean>(false)
  const {academicYearId, companySetupId} = useParams()
  const {formCreate, createData} = UseClass()

  const {datas: dataClassLevel} = UseClassLevel({findManyChoose: 'FIND-MANY'})

  useEffect(() => {
    if(academicYearId && companySetupId){
      formCreate.reset({
        academicYearId: academicYearId,
        companySetupId: companySetupId
      })
    }
  }, [academicYearId, companySetupId])

  const onSubmit = async (values: CreateClassSchemaType) => {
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
          <DialogTitle>Buat Kelas Untuk Tahun Ajaran</DialogTitle>
        </DialogHeader>
        <CardDescription>
          Tambahkan kelas tahun ajaran untuk kebutuhan pembelajaran
        </CardDescription>
        <Form {...formCreate}>
          <form onSubmit={formCreate.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormField control={formCreate.control} name="classLevelId" render={({ field }) => (
              <FormItem>
                <FormLabel>Tingkatan Kelas <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Select value={field.value} defaultValue={field.value} onValueChange={(e) => field.onChange(e)}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Pilih tingkatan kelas" />
                    </SelectTrigger>
                    <SelectContent>
                      {dataClassLevel?.map((classLevel, index) => (
                        <SelectItem value={classLevel.id} key={index}>{classLevel.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={formCreate.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Nama <RequiredStarMark /> </FormLabel>
                <FormControl>
                  <Input type="text" placeholder="A" {...field} />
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

            <OneClickButton submitted={submitted} style="bg-custom-green hover:bg-custom-hovergreen">Submit</OneClickButton>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default AdminClassCreate