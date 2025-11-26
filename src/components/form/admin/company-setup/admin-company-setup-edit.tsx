import { RequiredStarMark } from "@/components/required-star-mark";
import { Button } from "@/components/ui/button";
import { CardDescription } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { UseCompanySetup } from "@/hooks/api/use-company-setup";
import { UpdateCompanySetupSchemaType } from "@/interfaces/dto/company-setup.dto";
import { base64EncodeFileToBase64 } from "@/lib/base64";
import { Pen } from "lucide-react";
import { useEffect, useState } from "react";

const AdminCompanySetupEdit = ({ companyId }: { companyId: string }) => {
  const {formUpdate, fetchFindOneByIdForManagePurpose, updateData} = UseCompanySetup()

  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  useEffect(() => {
    if (companyId && isDialogOpen == true) {
      fetchFindOneByIdForManagePurpose({id: companyId});
    }
  }, [companyId, isDialogOpen]);

  const onSubmit = async (values: UpdateCompanySetupSchemaType) => {
    await updateData({id: companyId, data: values})
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger>
        <Button variant={"outline"} size={"sm"}>
          <Pen className="h-4 w-4 mr-1" />
          <span className="hidden sm:inline">Edit</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Ubah Setup Departemen</DialogTitle>
        </DialogHeader>
        <CardDescription>
          Ubah setup departemen untuk kebutuhan identitas departemen
        </CardDescription>
        <Form {...formUpdate}>
          <form
            onSubmit={formUpdate.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={formUpdate.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Nama <RequiredStarMark />{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="SMP Panvera - Bogor"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={formUpdate.control}
                name="branch"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Branch <RequiredStarMark />{" "}
                    </FormLabel>
                    <FormControl>
                      <Select
                      value={field.value}
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Branch" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MAIN">Pusat</SelectItem>
                          <SelectItem value="BRANCH">Cabang</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={formUpdate.control}
                name="latitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Latitude <RequiredStarMark />{" "}
                    </FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Latitude" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={formUpdate.control}
                name="longitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Longitude <RequiredStarMark />{" "}
                    </FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Longitude" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

                <FormField
                                control={formUpdate.control}
                                name="countToGraduate"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel>
                                      Jumlah Batas Kelulusan <RequiredStarMark />{" "}
                                    </FormLabel>
                                    <FormControl>
                                      <Input
                                        type="number"
                                        placeholder="Jumlah Batas Kelulusan"
                                        {...field}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                

            <FormField
              control={formUpdate.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Alamat <RequiredStarMark />{" "}
                  </FormLabel>
                  <FormControl>
                    <Textarea placeholder="Alamat" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            </div>


            <div className="flex flex-row gap-4">
              <div className="w-2/4">
                <FormField
                  control={formUpdate.control}
                  name="logo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Logo <RequiredStarMark />{" "}
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="image/*"
                          className=""
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const base64 = await base64EncodeFileToBase64({
                                file: file,
                              });
                              field.onChange(base64);
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-2/4">
                <img src={formUpdate.watch("logo") ?? "#"} alt="Logo Departemen" />
              </div>
            </div>

            <Button
              type="submit"
              className="bg-custom-green hover:bg-custom-hovergreen"
            >
              Submit
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AdminCompanySetupEdit;
