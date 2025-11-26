import { teacherCreateEssayQuestionSchema } from "@/interfaces/dto/essay-question.dto";
import { base64EncodeFileToBase64 } from "@/lib/base64";
import { UploadCloud } from "lucide-react";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface TeacherEssayDropZoneProps {
  state: teacherCreateEssayQuestionSchema[];
  setState: (value: teacherCreateEssayQuestionSchema[]) => void;
  maximumFiles: number;
  indexParent: number;
}

export const TeacherEssayDropZone = ({
  state,
  setState,
  maximumFiles,
  indexParent,
}: TeacherEssayDropZoneProps) => {
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const limitedFiles = acceptedFiles.slice(0, maximumFiles);
      const base64Files: string[] = [];

      for (const file of limitedFiles) {
        const encoded = await base64EncodeFileToBase64({ file });
        base64Files.push(encoded);
      }

      const updatedState = state.map((item, index) => {
        if (index !== indexParent) return item;
        return {
          ...item,
          questionModule: base64Files.map((file) => ({ file })),
        };
      });

      setState(updatedState);
    },
    [state, setState, maximumFiles, indexParent]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div
      {...getRootProps()}
      className="cursor-pointer border-4 border-dashed border-gray-400 bg-gradient-to-r from-white to-grey-50 hover:from-grey-50 hover:to-white transition-all duration-300 rounded-xl p-10 text-center shadow-lg"
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        {isDragActive ? (
          <h1 className="text-xl font-bold text-gray-700">Drop Files Kesini</h1>
        ) : state[indexParent]?.EssayQuestionModule?.length ? (
          <div className="grid grid-cols-4 gap-4">
            {state[indexParent].EssayQuestionModule.map((file, index) => (
              <img key={index} src={file.file} width={300} alt="Gambar Preview" />
            ))}
          </div>
        ) : (
          <div>
            <UploadCloud className="w-12 h-12 text-gray-500 mx-auto" />
            <h1 className="text-xl font-bold text-gray-700">
              Drag & Drop File / Klik Zona Drop
            </h1>
          </div>
        )}
        <p className="text-sm text-gray-500">Maximum {maximumFiles} files</p>
      </div>
    </div>
  );
};
