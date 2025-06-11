import React from 'react';

interface ActionButtonProps {
  onClick: () => void;
  label: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ onClick, label }) => {
  return (
    <button
      onClick={onClick}
      className='px-6 py-3 text-lg font-medium text-[var(--foreground-color)] border border-black rounded-lg shadow hover:opacity-90 transition z-20'
    >
      {label}
    </button>
  );
};

export default ActionButton;

//bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
