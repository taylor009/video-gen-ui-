// AgencyButton.tsx
import React from 'react';

interface AgencyButtonProps {
  onClick: () => void;
  isSelected: boolean;
  children: React.ReactNode;
}

const AgencyButton: React.FC<AgencyButtonProps> = ({
  onClick,
  isSelected,
  children,
}) => {
  return (
    <button
      onClick={onClick}
      className={`font-semibold text-lg h-[58px] w-full mx-auto sans-serif border-[#636FDD] border-2 px-2 py-2 rounded-sm focus:outline-none ${isSelected && 'bg-[#636FDD] text-white'}`}
    >
      {children}
    </button>
  );
};

export default AgencyButton;
