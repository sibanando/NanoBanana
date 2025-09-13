
import React from 'react';
import { useState } from 'react';
import { Header } from './components/Header';
import { ImageUpload } from './components/ImageUpload';
import { PromptInput } from './components/PromptInput';
import { ImageDisplay } from './components/ImageDisplay';
import { ErrorMessage } from './components/ErrorMessage';
import { Suggestions } from './components/Suggestions';
import { editImage, generateEditingSuggestions } from './services/geminiService';
import type { EditedImage } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [editedImage, setEditedImage] = useState<EditedImage | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState<boolean>(false);

  const fetchSuggestions = async (file: File) => {
    setIsGeneratingSuggestions(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];
        try {
          const result = await generateEditingSuggestions(base64data, file.type);
          setSuggestions(result);
        } catch (e: unknown) {
          console.error("Failed to generate suggestions:", e);
          // Silently fail on suggestions so as not to interrupt user flow
        } finally {
          setIsGeneratingSuggestions(false);
        }
      };
      reader.onerror = () => {
        console.error('Failed to read the image file for suggestions.');
        setIsGeneratingSuggestions(false);
      };
      reader.readAsDataURL(file);
    } catch (e: unknown) {
      console.error("An error occurred while setting up suggestion generation:", e);
      setIsGeneratingSuggestions(false);
    }
  };

  const handleImageUpload = (file: File) => {
    setOriginalImage(file);
    setOriginalImageUrl(URL.createObjectURL(file));
    setEditedImage(null);
    setError(null);
    setSuggestions([]);
    setPrompt('');
    fetchSuggestions(file);
  };

  const handleSelectSuggestion = (suggestion: string) => {
    setPrompt(suggestion);
  };

  const handleSubmit = async () => {
    if (!originalImage || !prompt) {
      setError('Please upload an image and provide an editing prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];
        try {
          const result = await editImage(base64data, originalImage.type, prompt);
          setEditedImage(result);
        } catch (e: unknown) {
          if (e instanceof Error) {
            setError(`An error occurred: ${e.message}`);
          } else {
            setError('An unknown error occurred during image editing.');
          }
        } finally {
          setIsLoading(false);
        }
      };
      reader.onerror = () => {
        setError('Failed to read the image file.');
        setIsLoading(false);
      };
      reader.readAsDataURL(originalImage);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`An error occurred: ${e.message}`);
      } else {
        setError('An unknown error occurred.');
      }
      setIsLoading(false);
    }
  };

  const isButtonDisabled = !originalImage || !prompt || isLoading;

  return (
    <div className="min-h-screen bg-base-100 text-content-100 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
          {/* Controls Column */}
          <div className="lg:col-span-4 bg-base-200 rounded-2xl p-6 shadow-lg flex flex-col space-y-6 h-full">
            <div>
              <h2 className="text-2xl font-bold text-white border-b border-base-300 pb-4 mb-4">1. Upload Image</h2>
              <ImageUpload onImageSelect={handleImageUpload} />
            </div>

            {originalImage && (
              <Suggestions
                isLoading={isGeneratingSuggestions}
                suggestions={suggestions}
                onSelectSuggestion={handleSelectSuggestion}
              />
            )}

            <div>
              <h2 className="text-2xl font-bold text-white border-b border-base-300 pb-4 mb-4">2. Describe Your Edit</h2>
              <PromptInput value={prompt} onChange={setPrompt} disabled={!originalImage} />
            </div>

            <div className="mt-auto pt-6">
              <button
                onClick={handleSubmit}
                disabled={isButtonDisabled}
                className="w-full text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out flex items-center justify-center
                          bg-gradient-to-r from-brand-primary to-brand-secondary
                          hover:from-brand-primary hover:to-brand-primary
                          disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed disabled:shadow-none
                          focus:outline-none focus:ring-4 focus:ring-purple-300 transform hover:scale-105"
              >
                {isLoading ? 'Generating...' : 'Generate Image'}
              </button>
            </div>
          </div>

          {/* Display Column */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <ImageDisplay title="Original Image" imageUrl={originalImageUrl} />
            <ImageDisplay 
              title="Edited Image" 
              imageUrl={editedImage?.imageUrl ?? null} 
              isLoading={isLoading} 
              caption={editedImage?.text ?? null}
              allowDownload={!!editedImage}
            />
          </div>
        </div>
        {error && <ErrorMessage message={error} onClose={() => setError(null)} />}
      </main>
    </div>
  );
};

export default App;
