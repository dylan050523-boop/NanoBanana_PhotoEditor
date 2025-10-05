
import React from 'react';

interface PromptInputProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, isLoading }) => {
    return (
        <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
                2. Describe your edit
            </label>
            <textarea
                id="prompt"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={isLoading}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 resize-none disabled:opacity-50"
                placeholder="e.g., 'add a birthday hat on the cat' or 'make the sky look like a galaxy'"
            />
        </div>
    );
};

export default PromptInput;
