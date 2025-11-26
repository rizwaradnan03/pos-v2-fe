import { fileFileDownloadOptionsInterfae } from "@/interfaces/file-interface";

export const fileFileDownload = ({ data, fileName, mimeType = 'application/octet-stream' }: fileFileDownloadOptionsInterfae) => {
  const blob = new Blob([data], { type: mimeType });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

export const fileGetEstimatedSize = ({base64}: {base64: string}): number => {
    const base64Str = base64.split(",")[1] || ""
    return Math.round((base64Str.length * 3) / 4)
}

export const fileGenerateFakeName = ({ext, index}: {ext: string, index: number}): string => {
    return `file-${index + 1}.${ext}`
}

export const fileFormatFileSize = ({bytes}: {bytes: number}) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

export const fileFileSize = ({size}: {size: number}): number => {
    return size * 1024 * 1024
}