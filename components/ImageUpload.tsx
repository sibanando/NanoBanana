
import React, { useRef, useState } from 'react';
import { Icon } from './Icon';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect }) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
      setFileName(file.name);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <label
        htmlFor="dropzone-file"
        onClick={handleClick}
        className="flex flex-col items-center justify-center w-full h-48 border-2 border-base-300 border-dashed rounded-lg cursor-pointer bg-base-100 hover:bg-base-300/50 transition-colors"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <Icon name="upload" className="w-10 h-10 mb-3 text-content-200" />
          <p className="mb-2 text-sm text-content-200"><span className="font-semibold">Click to upload</span> or drag and drop</p>
          <p className="text-xs text-content-200">PNG, JPG, GIF up to 10MB</p>
        </div>
        <input ref={fileInputRef} id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/gif" />
      </label>
      {fileName && <p className="mt-2 text-sm text-content-200">Selected: <span className="font-semibold text-content-100">{fileName}</span></p>}
    </div>
  );
};
