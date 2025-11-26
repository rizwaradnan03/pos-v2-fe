import { SignUpUser } from "@/api/user";
import OneClickButton from "@/components/button/one-click-button";
import { RequiredStarMark } from "@/components/required-star-mark";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  signUpUserSchema,
  SignUpUserSchemaType,
} from "@/interfaces/dto/user.dto";
import { stringGetPassword, stringGetUsername } from "@/lib/string";
import { WebRefresh } from "@/lib/web";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const AdminStudentAccountCreate = () => {
  const [submitted, setSubmitted] = useState<boolean>(false);

  const form = useForm<SignUpUserSchemaType>({
    resolver: zodResolver(signUpUserSchema),
    defaultValues: {
      username: "",
      parentName: "",
      password: "",
      nis: "",
      address: "",
      gender: "P",
      role: "STUDENT",
    },
  });

  const name = form.watch("name");
  const nis = form.watch("nis");

  const generateUsernameAndPassword = () => {
    form.reset({
      ...form.getValues(),
      username: stringGetUsername({ name: name as string, nis: nis as string }),
      password: stringGetPassword({ name: name as string }),
    });
  };

  useEffect(() => {
    if (name && nis && nis.length > 4) {
      generateUsernameAndPassword();
    } else {
      form.reset({
        ...form.getValues(),
        username: "",
        password: "",
      });
    }
  }, [name, nis]);

  const onSubmit = async (value: SignUpUserSchemaType) => {
    try {
      setSubmitted(true);

      await SignUpUser({ data: value })

      toast.success("Berhasil membuat data murid")

      WebRefresh();
    } catch (error: any) {
      toast.error(error);
    } finally {
      setSubmitted(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button className="mobile:w-full laptop:w-auto">
          <Plus /> Tambah (Perorang)
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Buat Akun Murid</DialogTitle>
        </DialogHeader>
        <DialogDescription>Tambahkan akun murid</DialogDescription>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="nis"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    NIS <RequiredStarMark />
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="contoh: 123456"
                      maxLength={10}
                      onChange={(e) => {
                        const onlyNumbers = e.target.value.replace(/\D/g, "");
                        field.onChange(onlyNumbers);
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Nama <RequiredStarMark />
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="Felicia Fransiska"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Username <RequiredStarMark />
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="john123"
                      {...field}
                      readOnly
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Password <RequiredStarMark />
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="*******"
                      {...field}
                      readOnly
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <hr />
              <FormField
              control={form.control}
              name="parentName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Nama Orang Tua <RequiredStarMark />
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="felipe"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />


            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Alamat <RequiredStarMark />
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Masukkan alamat lengkap..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Jenis Kelamin <RequiredStarMark />
                  </FormLabel>
                  <FormControl>
                    <Select value={field.value} defaultValue={field.value} onValueChange={(e) => field.onChange(e)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Pilih tingkatan kelas" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="P">
                          Perempuan
                        </SelectItem>
                        <SelectItem value="L">
                          Laki - Laki
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <OneClickButton
              style="w-full bg-custom-green hover:bg-custom-hovergreen"
              submitted={submitted}
            >
              Simpan
            </OneClickButton>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
