
import React from 'react';
import { Loader } from './Loader';
import { Icon } from './Icon';

interface SuggestionsProps {
  suggestions: string[];
  isLoading: boolean;
  onSelectSuggestion: (suggestion: string) => void;
}

export const Suggestions: React.FC<SuggestionsProps> = ({ suggestions, isLoading, onSelectSuggestion }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-white mb-3">Need some inspiration?</h3>
      {isLoading && (
        <div className="flex flex-col items-center justify-center p-4">
          <Loader />
          <p className="mt-2 text-sm text-content-200">Generating ideas...</p>
        </div>
      )}
      {!isLoading && suggestions.length > 0 && (
        <div className="flex flex-col space-y-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSelectSuggestion(suggestion)}
              className="w-full text-left p-3 bg-base-100 rounded-md hover:bg-base-300/70 transition-colors text-content-200 hover:text-content-100 text-sm"
              aria-label={`Use suggestion: ${suggestion}`}
            >
              "{suggestion}"
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
