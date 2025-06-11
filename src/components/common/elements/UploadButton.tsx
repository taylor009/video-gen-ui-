import React from 'react';

interface UploadButtonProps {
  onUpload: () => void;
}

export const UploadButton: React.FC<UploadButtonProps> = ({ onUpload }) => (
  <button type='button' onClick={onUpload} className='upload-button-style'>
    Upload Photos
  </button>
);
