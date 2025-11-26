export const fileExtension = ({stringFile}: {stringFile: string}) => {
    let str = ""

    for(let i = stringFile.length -1;i >= 0; i--){
        if(stringFile[i] == "."){
            break
        }
        str += stringFile[i]
    }

    let reversedStr = ""

    for(let i = str.length - 1;i >= 0;i--){
        reversedStr += str[i]
    }

    return reversedStr
}

export const fileExtensionFromBase64 = ({ base64String }: { base64String: string }) : string | null => {
  const result = base64String.match(/^data:(.+);base64,/);
  if (!result) return null;
  const mimeType = result[1];

  const map: { [key: string]: string } = {
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/png': 'png',
    'image/gif': 'gif',
    'image/bmp': 'bmp',
    'image/webp': 'webp',
    'image/svg+xml': 'svg',
    'image/tiff': 'tiff',
    'image/x-icon': 'ico',

    'application/pdf': 'pdf',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'application/vnd.ms-excel': 'xls',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
    'application/vnd.ms-powerpoint': 'ppt',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
    'text/plain': 'txt',
    'text/csv': 'csv',
    'application/rtf': 'rtf',

    'audio/mpeg': 'mp3',
    'audio/wav': 'wav',
    'audio/ogg': 'ogg',
    'audio/mp4': 'm4a',
    'audio/aac': 'aac',

    'video/mp4': 'mp4',
    'video/x-msvideo': 'avi',
    'video/mpeg': 'mpeg',
    'video/webm': 'webm',
    'video/quicktime': 'mov',

    'application/zip': 'zip',
    'application/x-rar-compressed': 'rar',
    'application/x-7z-compressed': '7z',
    'application/x-tar': 'tar',
    'application/gzip': 'gz',

    'application/json': 'json',
    'application/xml': 'xml',
    'application/octet-stream': 'bin',
  };

  return map[mimeType] || null;
};

export const fileMimeTypeFromExtension = ({extension}: {extension: string}): string => {
  const map: Record<string, string> = {
    // Dokumen
    pdf: "application/pdf",
    txt: "text/plain",
    html: "text/html",
    xml: "application/xml",
    json: "application/json",
    csv: "text/csv",

    // Gambar
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",

    // Video
    mp4: "video/mp4",
    webm: "video/webm",
    ogg: "video/ogg",

    // Audio
    mp3: "audio/mpeg",
    wav: "audio/wav",

    // Office
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",

    // Arsip
    zip: "application/zip",
    rar: "application/vnd.rar",
    "7z": "application/x-7z-compressed",
  };

  return map[extension.toLowerCase()] || "application/octet-stream";
};
