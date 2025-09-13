
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, disabled = false }) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      placeholder={disabled ? "Upload an image first" : "e.g., 'Add a party hat on the cat' or 'Make the background a snowy mountain'"}
      rows={4}
      className="w-full p-4 bg-base-100 border-2 border-base-300 rounded-lg text-content-100
                 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all
                 disabled:bg-base-300/50 disabled:cursor-not-allowed"
    />
  );
};
