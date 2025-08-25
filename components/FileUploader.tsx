"use client";
import { Button } from "@/components/ui/button";
import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import UploadButton from "../assets/icons/upload.svg";
import Image from "next/image";
import { cn, convertFileToUrl, getFileType } from "@/lib/utils";
import Thumbnail from "./Thumbnail";
import remove from "../assets/icons/remove.svg";
import loadergif from "../assets/icons/file-loader.gif";
import { uploadFile } from "@/lib/actions/file.action";
import { usePathname } from "next/navigation";
const handleError = (error: unknown, message: string) => {
  console.log(error, message);
  throw error;
};
const FileUploader = ({ ownerId, accountId, className }: FileUploaderProps) => {
  const path = usePathname();
  const [files, setFiles] = useState<File[]>([]);
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
    uploadFile({ file: acceptedFiles[0], ownerId, accountId, path });
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
  });

  const handleRemoveFile = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>,
    fileName: string
  ) => {
    console.log(files);
    console.log("inwork");
    e.stopPropagation();
    setFiles((prevFiles) => {
      return prevFiles.filter((file) => file.name != fileName);
    });
    console.log(files);
  };

  return (
    <div {...getRootProps()}>
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the files here ...</p>
      ) : (
        <>
          <Button type="button" className={cn("uploader-button", className)}>
            <Image src={UploadButton} alt="upload" width={24} height={24} />
            <p>Upload</p>
          </Button>
          {files.length > 0 && (
            <ul className="uploader-preview-list">
              <h4 className="h4 text-light-100">Uploading</h4>

              {files.map((file, index) => {
                const { type, extension } = getFileType(file.name);
                // console.log("file is");
                // console.log(file);

                return (
                  <li
                    key={`${file.name}-${index}`}
                    className="uploader-preview-item"
                  >
                    <div className="flex items-center gap-3">
                      <Thumbnail
                        type={type}
                        extension={extension}
                        url={convertFileToUrl(file)}
                      />

                      <div className="preview-item-name">
                        {file.name}
                        <Image
                          src={loadergif}
                          width={80}
                          height={26}
                          alt="Loader"
                        />
                      </div>
                    </div>

                    <Image
                      src={remove}
                      width={24}
                      height={24}
                      alt="Remove"
                      onClick={(e) => handleRemoveFile(e, file.name)}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
};

export default FileUploader;
