
import React, { useState, useCallback } from 'react';
import { editImageWithGemini } from './services/geminiService';
import { EditResult } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PromptInput from './components/PromptInput';
import ImageDisplay from './components/ImageDisplay';
import Alert from './components/Alert';
import Spinner from './components/Spinner';

const App: React.FC = () => {
    const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
    const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [editResult, setEditResult] = useState<EditResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = (file: File) => {
        setOriginalImageFile(file);
        setEditResult(null);
        setError(null);
        const reader = new FileReader();
        reader.onloadend = () => {
            setOriginalImageUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const fileToGenerativePart = (file: File): Promise<{mimeType: string, data: string}> => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64Data = (reader.result as string).split(',')[1];
                resolve({
                    mimeType: file.type,
                    data: base64Data,
                });
            };
            reader.readAsDataURL(file);
        });
    };

    const handleSubmit = useCallback(async () => {
        if (!originalImageFile || !prompt) {
            setError('Please upload an image and provide a prompt.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setEditResult(null);

        try {
            const imageData = await fileToGenerativePart(originalImageFile);
            const result = await editImageWithGemini(imageData, prompt);
            setEditResult(result);
        } catch (e) {
            console.error(e);
            setError(e instanceof Error ? e.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [originalImageFile, prompt]);

    const isButtonDisabled = !originalImageFile || !prompt.trim() || isLoading;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans antialiased">
            <main className="container mx-auto px-4 py-8">
                <Header />

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Controls Column */}
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col gap-6">
                        <ImageUploader onImageSelect={handleImageSelect} originalImageUrl={originalImageUrl} />
                        <PromptInput prompt={prompt} setPrompt={setPrompt} isLoading={isLoading} />
                        <button
                            onClick={handleSubmit}
                            disabled={isButtonDisabled}
                            className={`w-full flex items-center justify-center text-lg font-semibold py-3 px-6 rounded-xl transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-opacity-50
                                ${isButtonDisabled
                                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                    : 'bg-indigo-600 hover:bg-indigo-700 text-white focus:ring-indigo-500'
                                }`}
                        >
                            {isLoading ? (
                                <>
                                    <Spinner />
                                    Editing...
                                </>
                            ) : (
                                'Edit Photo'
                            )}
                        </button>
                    </div>

                    {/* Display Column */}
                    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg min-h-[400px]">
                        {error && <Alert message={error} />}
                        <ImageDisplay 
                            originalImage={originalImageUrl} 
                            editedImage={editResult?.imageUrl ?? null} 
                            editedText={editResult?.text ?? null} 
                            isLoading={isLoading} 
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
