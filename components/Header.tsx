
import React from 'react';
import { Icon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="bg-base-200/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <Icon name="logo" className="h-10 w-10 text-brand-primary" />
            <div>
              <h1 className="text-2xl font-bold text-white">AI Photo Editor</h1>
              <p className="text-sm text-content-200">Powered by Gemini Nano Banana</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
