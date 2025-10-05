
import React from 'react';

const Header: React.FC = () => (
    <header className="text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            AI Photo Editor
        </h1>
        <p className="mt-2 text-lg text-gray-400">
            Powered by Gemini <span className="font-mono bg-gray-700 text-purple-300 px-2 py-1 rounded-md">nano-banana</span>
        </p>
    </header>
);

export default Header;
