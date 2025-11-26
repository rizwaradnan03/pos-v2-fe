import { base64EncodeFileToBase64 } from '@/lib/base64'
import { fileExtensionFromBase64 } from '@/lib/file-extension'
import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import ImageIcon from '../image-icon'

const Dropzone = ({ setFiles, files, maximumFiles }: { setFiles: (files: string[]) => void, files?: string[], maximumFiles: number }) => {

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        let filesArray: File[] | undefined = undefined

        if (acceptedFiles.length > maximumFiles) {
            filesArray = acceptedFiles.slice(0, maximumFiles)
        } else {
            filesArray = acceptedFiles
        }

        if (!filesArray) {
            return
        }

        let base64Files: string[] = []

        for (let i = 0; i < filesArray.length; i++) {
            const encodedFile = await base64EncodeFileToBase64({ file: filesArray[i] })

            base64Files.push(encodedFile)
        }

        setFiles(base64Files)
    }, [])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

    return (
        <>
            <div className='flex shadow-md p-8 rounded-md border-dashed border-2 justify-center' {...getRootProps()}>
                <input {...getInputProps()} />
                {isDragActive ? (
                    <h1>Drop Files Kesini</h1>
                ) : (
                    files && files.length > 0 ? (
                        <div className='grid grid-cols-4 gap-4'>
                            {
                                files.map((file, index) => (
                                    <ImageIcon type={fileExtensionFromBase64({base64String: file}) || undefined} key={index + 1} />
                                ))
                            }
                        </div>
                    ) : (
                        <div>
                            <h1>Drag & Drop File / Klik Zona Drop</h1>
                        </div>
                    )
                )}
            </div>
        </>
    )
}

export default Dropzone