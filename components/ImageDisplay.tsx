
import React from 'react';
import { Loader } from './Loader';
import { Icon } from './Icon';

interface ImageDisplayProps {
  title: string;
  imageUrl: string | null;
  isLoading?: boolean;
  caption?: string | null;
  allowDownload?: boolean;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl, isLoading = false, caption, allowDownload = false }) => {
  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    const mimeType = imageUrl.split(';')[0].split(':')[1];
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `edited-image.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-base-200 rounded-2xl p-4 shadow-lg flex flex-col h-full">
      <h3 className="text-xl font-bold text-center text-white mb-4">{title}</h3>
      <div className="aspect-square w-full bg-base-100 rounded-lg flex items-center justify-center relative overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10">
            <Loader />
            <p className="text-white mt-4 text-center">AI is thinking...</p>
          </div>
        )}
        {!imageUrl && !isLoading && (
          <div className="text-center text-content-200">
            <Icon name="image" className="w-16 h-16 mx-auto" />
            <p>Your image will appear here</p>
          </div>
        )}
        {imageUrl && <img src={imageUrl} alt={title} className="w-full h-full object-contain" />}

        {allowDownload && imageUrl && (
           <button
             onClick={handleDownload}
             className="absolute top-2 right-2 bg-black/50 p-2 rounded-full text-white hover:bg-black/75 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary"
             aria-label="Download image"
           >
             <Icon name="download" className="w-5 h-5" />
           </button>
        )}
      </div>
      {caption && (
        <div className="mt-4 p-3 bg-base-100 rounded-lg">
          <p className="text-sm text-content-100 italic">"{caption}"</p>
        </div>
      )}
    </div>
  );
};
