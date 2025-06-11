// FramingSelection.tsx
import React from 'react';

interface FramingSelectionProps {
  selectedSize: string;
  onSelectSize: (size: string) => void;
}

const FramingSelection: React.FC<FramingSelectionProps> = ({
  selectedSize,
  onSelectSize,
}) => {
  const options = {
    '1920x1080': 'Horizontal',
    '1080x1920': 'Vertical',
  };
  return (
    <div className='flex gap-4 mb-4'>
      {Object.entries(options).map(([value, label]) => (
        <button
          key={value}
          onClick={() => onSelectSize(value)}
          className={`btn-vibe ${selectedSize === value ? 'active' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default FramingSelection;
