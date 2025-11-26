export interface FileModuleInterface {
  id: string;
  name: string;
  file: string;
  parentId: string;
  isExisting: boolean;
}

export interface FileDropzoneProps {
  index?: number,
  parentId: string;
  files: FileModuleInterface[];
  setFiles: (files: FileModuleInterface[], index?: number) => void;
  maxFiles?: number;
  maxSize?: number;
  acceptedFileTypes?: Record<string, string[]>;
  className?: string;
}

export interface fileFileDownloadOptionsInterfae {
  data: BlobPart;
  fileName: string;
  mimeType?: string;
}
