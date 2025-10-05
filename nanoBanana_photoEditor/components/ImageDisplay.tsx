
import React from 'react';

interface ImageDisplayProps {
    originalImage: string | null;
    editedImage: string | null;
    editedText: string | null;
    isLoading: boolean;
}

const ImageCard: React.FC<{ title: string; imageUrl: string | null; children?: React.ReactNode; isLoading?: boolean; }> = ({ title, imageUrl, children, isLoading }) => {
    return (
        <div className="flex flex-col items-center w-full">
            <h3 className="text-lg font-semibold text-gray-300 mb-3">{title}</h3>
            <div className="relative w-full aspect-square bg-gray-700/50 rounded-lg flex items-center justify-center overflow-hidden">
                {isLoading && (
                     <div className="absolute inset-0 bg-gray-900 bg-opacity-70 flex flex-col items-center justify-center z-10">
                        <svg className="animate-spin h-10 w-10 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="mt-4 text-gray-300">Editing in progress...</p>
                    </div>
                )}
                {imageUrl ? (
                     <img src={imageUrl} alt={title} className="object-contain max-h-full max-w-full" />
                ) : (
                    children
                )}
            </div>
        </div>
    );
};

const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImage, editedImage, editedText, isLoading }) => {
    const hasResult = editedImage || editedText;

    if (!originalImage && !isLoading) {
        return (
            <div className="flex items-center justify-center h-full text-gray-500">
                <p>Your original and edited images will appear here.</p>
            </div>
        );
    }
    
    return (
        <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ImageCard title="Original" imageUrl={originalImage} />
                <ImageCard title="Edited" imageUrl={editedImage} isLoading={isLoading && !hasResult}>
                   {!editedImage && !isLoading && (
                       <div className="text-center text-gray-500 px-4">
                           <p>Your edited image will appear here once generated.</p>
                       </div>
                   )}
                </ImageCard>
            </div>
            {editedText && (
                <div className="mt-4 bg-gray-700 p-4 rounded-lg">
                    <p className="text-sm text-gray-300 italic">{editedText}</p>
                </div>
            )}
        </div>
    );
};

export default ImageDisplay;
