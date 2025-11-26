import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";
import { Card, CardContent } from "../../ui/card";
import ImageIcon from "../../image-icon";
import { fileExtensionFromBase64 } from "@/lib/file-extension";
import { Badge } from "../../ui/badge";
import {
  fileFormatFileSize,
  fileGenerateFakeName,
  fileGetEstimatedSize,
} from "@/lib/file";
import { useEffect, useState } from "react";
import { fileFetchFileAsBase64FromWebUrl } from "@/lib/base64";
import { FileModuleInterface } from "@/interfaces/file-interface";
import { ISCbtEssayQuestionModule } from "@/interfaces/api/cbt-essay-question-module-api-interface";

const CbtEssayCard = ({
  questionModule,
  question,
  answer,
  index,
  onAnswerChange,
}: {
  questionModule: ISCbtEssayQuestionModule[];
  question: string;
  answer?: string | null;
  index: number;
  onAnswerChange: (questionIndex: number, answer: string) => void;
}) => {
  const [loadedModules, setLoadedModules] = useState<FileModuleInterface[]>([]);

  useEffect(() => {
    const fetchAllModules = async () => {
      const result: FileModuleInterface[] = [];

      for (const module of questionModule) {
        try {
          const file = await fileFetchFileAsBase64FromWebUrl({
            fileUrl: module.file,
          });

          result.push({
            ...module,
            name: module.name,
            file: file as string,
            parentId: "",
            isExisting: false
          });
        } catch (error) {
          console.error("Gagal fetch file:", module.file, error);
        }
      }

      setLoadedModules(result);
    };

    fetchAllModules();
  }, [questionModule]);

  return (
    <div className="space-y-4">
      <div className="text-lg font-medium">
        <span className="mr-2">Soal {index + 1} :</span>
        {question}
      </div>

      <div>
        <Label>Attachments :</Label>
        <div className="grid grid-cols-4 gap-4 mt-2">
          {loadedModules.map((module, i) => {
            const ext = fileExtensionFromBase64({ base64String: module.file }) as string;

            return (
              <Dialog key={i}>
                <DialogTrigger>
                  <Card className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center">
                          <ImageIcon type={ext} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="text-sm font-medium truncate">
                              {fileGenerateFakeName({ ext, index: i })}
                            </p>
                            <Badge className="text-xs bg-muted text-muted-foreground">
                              {ext.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {fileFormatFileSize({
                              bytes: fileGetEstimatedSize({ base64: module.file }),
                            })}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>

                <DialogContent className="max-w-4xl h-[80vh] flex flex-col gap-4">
                  <DialogTitle>Attachment {i + 1}</DialogTitle>
                  <DialogDescription>File pendukung</DialogDescription>
                  <div className="flex-1">
                    {["pdf", "txt", "html", "xml", "csv", "json", "jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext) ? (
                      <iframe
                        src={module.file}
                        frameBorder="0"
                        className="w-full h-full rounded-md border"
                      />
                    ) : ["mp4", "webm", "ogg"].includes(ext) ? (
                      <video controls className="w-full h-full rounded-md">
                        <source src={module.file} type={`video/${ext}`} />
                      </video>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        File tidak dapat ditampilkan langsung.
                      </p>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>

      <div>
        <Label>Jawaban Anda</Label>
        <Textarea
          placeholder="Jawaban Anda..."
          value={answer || ""}
          onChange={(e) => onAnswerChange(index, e.target.value)}
        />
      </div>
    </div>
  );
};

export default CbtEssayCard;
