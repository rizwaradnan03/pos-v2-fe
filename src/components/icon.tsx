import {
  File,
  FileArchive,
  FileCode,
  FileText,
  Film,
  ImageIcon,
} from "lucide-react";

export const iconGetFileIcon = (fileType: string) => {

  const type = fileType.toLowerCase();
  if (type.includes("pdf")) {
    return <FileText className="h-10 w-10 text-red-500" />;
  } else if (
    type.includes("image") ||
    type.includes("jpg") ||
    type.includes("jpeg") ||
    type.includes("png")
  ) {
    return <ImageIcon className="h-10 w-10 text-blue-500" />;
  } else if (type.includes("word") || type.includes("doc")) {
    return <FileText className="h-10 w-10 text-blue-700" />;
  } else if (type.includes("excel") || type.includes("xls")) {
    return <FileText className="h-10 w-10 text-green-600" />;
  } else if (type.includes("powerpoint") || type.includes("ppt")) {
    return <FileText className="h-10 w-10 text-orange-500" />;
  } else if (type.includes("zip") || type.includes("rar")) {
    return <FileArchive className="h-10 w-10 text-yellow-600" />;
  } else if (type.includes("video") || type.includes("mp4")) {
    return <Film className="h-10 w-10 text-purple-500" />;
  } else if (type.includes("code") || type.includes("txt")) {
    return <FileCode className="h-10 w-10 text-gray-600" />;
  } else {
    return <File className="h-10 w-10 text-gray-500" />;
  }
};
