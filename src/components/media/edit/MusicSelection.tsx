// MusicSelection.tsx
import React from 'react';

interface MusicSelectionProps {
  wantsMusic: boolean;
  onToggleMusic: (wantsMusic: boolean) => void;
}

const MusicSelection: React.FC<MusicSelectionProps> = ({
  wantsMusic,
  onToggleMusic,
}) => {
  return (
    <div className='flex gap-4 mb-4'>
      <button
        onClick={() => onToggleMusic(true)}
        className={`btn-vibe ${wantsMusic ? 'active' : ''}`}
      >
        With Music
      </button>
      <button
        onClick={() => onToggleMusic(false)}
        className={`btn-vibe ${!wantsMusic ? 'active' : ''}`}
      >
        Silent
      </button>
    </div>
  );
};

export default MusicSelection;
