import { useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, AlertCircle, Eye, Download, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { base64EncodeFileToBase64 } from "@/lib/base64"
import ImageIcon from "../image-icon"
import { fileExtensionFromBase64, fileMimeTypeFromExtension } from "@/lib/file-extension"
import { FileDropzoneProps, FileModuleInterface } from "@/interfaces/file-interface"
import { fileFileDownload, fileFileSize, fileFormatFileSize, fileGetEstimatedSize } from "@/lib/file"
import { v4 as uuidv4 } from "uuid"
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog"
import { stringGetFileNameWithoutExtension } from "@/lib/string"

const SubmissionDropzone = ({
    parentId,
    files,
    setFiles,
    maxFiles = 5,
    maxSize = fileFileSize({ size: 10 }),
    acceptedFileTypes = {
        "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"],
        "video/*": [".mp4", ".mov", ".avi", ".mkv"],
        "application/pdf": [".pdf"],
        "application/msword": [".doc"],
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
        "application/vnd.ms-excel": [".xls"],
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
        "application/vnd.ms-powerpoint": [".ppt"],
        "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
        "text/plain": [".txt"],
        "application/zip": [".zip"],
        "application/x-rar-compressed": [".rar"],
    },
    className,
    index,
}: FileDropzoneProps) => {

    const onDrop = useCallback(
        async (acceptedFiles: File[], rejectedFiles: any[]) => {
            if (rejectedFiles.length > 0) {
            }

            const newBase64: FileModuleInterface[] = []

            for (const file of acceptedFiles) {
                const base64 = await base64EncodeFileToBase64({ file })
                newBase64.push({
                    id: uuidv4(),
                    name: stringGetFileNameWithoutExtension({fileName: file.name}),
                    file: base64,
                    parentId: parentId,
                    isExisting: true
                })
            }

            const combined = [...files, ...newBase64].slice(0, maxFiles)

            if (Number(index) >= 0) {
                setFiles(combined, index)
            } else {
                setFiles(combined)
            }
        },
        [files, maxFiles]
    )

    const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
        onDrop,
        accept: acceptedFileTypes,
        maxSize,
        maxFiles,
        multiple: true,
    })

    const handleRemove = (indexOfFile: number) => {
        if (Number(index) >= 0) {
            setFiles(files.map((file, indexMap) => {
                return {
                    ...file,
                    isExisting: indexMap == indexOfFile ? false : file.isExisting
                }
            }), index)
        } else {
            setFiles(files.map((file, indexMap) => {
                return {
                    ...file,
                    isExisting: indexMap == indexOfFile ? false : file.isExisting
                }
            }))
        }
    }

    return (
        <div className={cn("w-full space-y-4", className)}>
            <Card
                {...getRootProps()}
                className={cn(
                    "border-2 border-dashed transition-colors duration-200 cursor-pointer hover:border-primary/50",
                    isDragActive && !isDragReject && "border-primary bg-primary/5",
                    isDragReject && "border-destructive bg-destructive/5",
                    files.length >= maxFiles && "opacity-50 cursor-not-allowed"
                )}
            >
                <CardContent className="flex flex-col items-center justify-center py-12 px-6">
                    <input {...getInputProps()} disabled={files.length >= maxFiles} />
                    <div className="flex flex-col items-center space-y-4">
                        <div
                            className={cn(
                                "rounded-full p-4 transition-colors",
                                isDragActive && !isDragReject && "bg-primary/10",
                                isDragReject && "bg-destructive/10",
                                !isDragActive && "bg-muted"
                            )}
                        >
                            {isDragReject ? (
                                <AlertCircle className="h-8 w-8 text-destructive" />
                            ) : (
                                <Upload className={cn("h-8 w-8", isDragActive ? "text-primary" : "text-muted-foreground")} />
                            )}
                        </div>
                        <div className="text-center space-y-2">
                            {isDragReject ? (
                                <p className="text-sm text-destructive font-medium">Some files are not supported</p>
                            ) : isDragActive ? (
                                <p className="text-sm text-primary font-medium">Drop files ke sini untuk upload</p>
                            ) : (
                                <>
                                    <p className="text-sm font-medium">
                                        Drag and drop files, atau{" "}
                                        <span className="text-primary underline">Klik untuk mengUpload</span>
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Maximum {maxFiles} files, up to {fileFormatFileSize({ bytes: maxSize })} each
                                    </p>
                                </>
                            )}
                        </div>
                        {files.length >= maxFiles && (
                            <Badge variant="secondary" className="text-xs">
                                Maximum files reached ({maxFiles})
                            </Badge>
                        )}
                    </div>
                </CardContent>
            </Card>

            {files.filter((file) => file.isExisting == true).length > 0 && (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium">
                            Uploaded Files ({files.filter((file) => file.isExisting == true).length}/{maxFiles})
                        </h3>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                setFiles([])
                            }}
                        >
                            Clear All
                        </Button>
                    </div>

                    <div className="grid gap-3">
                        {files.map((file, index) => (
                            file.isExisting == true &&
                            <Card key={index} className="overflow-hidden">
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center">
                                            <ImageIcon type={fileExtensionFromBase64({ base64String: file.file }) as string} />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <p className="text-sm font-medium truncate">{file.name}</p>
                                                <Badge className="text-xs bg-muted text-muted-foreground">
                                                    {fileExtensionFromBase64({ base64String: file.file })?.toString().toUpperCase()}
                                                </Badge>
                                            </div>
                                            <p className="text-xs text-muted-foreground">{fileFormatFileSize({ bytes: fileGetEstimatedSize({ base64: file.file }) })}</p>
                                        </div>

                                        <div className="flex items-center space-x-1">
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button variant="ghost" size="sm">
                                                        <Eye className="h-4 w-4" />
                                                    </Button>
                                                </DialogTrigger>

                                                <DialogContent className="max-w-4xl h-[80vh] flex flex-col gap-4">
                                                    <div className="flex justify-between items-center">
                                                        <h2 className="text-lg font-semibold">Pratinjau File</h2>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="flex gap-2 items-center"
                                                        >
                                                            <Download className="h-4 w-4" />
                                                            <span>Unduh</span>
                                                        </Button>
                                                    </div>

                                                    <div className="flex-1">
                                                        {["pdf", "txt", "html", "xml", "csv", "json", "jpg", "jpeg", "png", "gif", "webp", "svg"].includes(fileExtensionFromBase64({ base64String: file.file }) as string) ? (
                                                            <iframe
                                                                src={file.file}
                                                                frameBorder="0"
                                                                className="w-full h-full rounded-md border"
                                                            />
                                                        ) : ["mp4", "webm", "ogg"].includes(fileExtensionFromBase64({ base64String: file.file }) as string) ? (
                                                            <video controls className="w-full h-full rounded-md">
                                                                <source src={file.file} type={`video/${fileExtensionFromBase64({ base64String: file.file })}`} />
                                                            </video>
                                                        ) : null}
                                                    </div>
                                                </DialogContent>
                                            </Dialog>


                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => fileFileDownload({ data: file.file, mimeType: fileMimeTypeFromExtension({ extension: fileExtensionFromBase64({ base64String: file.file }) as string }), fileName: "file" })}
                                            >
                                                <Download className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleRemove(index)}
                                                className="text-destructive hover:text-destructive"
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default SubmissionDropzone
