
import React from 'react';

interface ErrorMessageProps {
  message: string;
  onClose: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onClose }) => {
  return (
    <div className="fixed bottom-5 right-5 bg-red-500 text-white py-3 px-5 rounded-lg shadow-xl flex items-center justify-between animate-pulse">
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 text-white hover:text-red-100 font-bold">
        &times;
      </button>
    </div>
  );
};
