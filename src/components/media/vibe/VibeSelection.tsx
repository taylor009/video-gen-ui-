// VibeSelection.tsx
import React from 'react';

interface VibeSelectionProps {
  selectedVibe: string;
  onSelectVibe: (vibe: string) => void;
}

const VibeSelection: React.FC<VibeSelectionProps> = ({
  selectedVibe,
  onSelectVibe,
}) => {
  return (
    <div className='flex gap-4 mb-4'>
      {['chill', 'fun'].map((vibe) => (
        <button
          key={vibe}
          onClick={() => onSelectVibe(vibe)}
          className={`btn-vibe ${selectedVibe === vibe ? 'active' : ''}`}
        >
          {vibe.charAt(0).toUpperCase() + vibe.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default VibeSelection;
