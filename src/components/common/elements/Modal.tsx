// Modal.tsx
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: () => void;
  children: React.ReactNode;
}

const ModalComponent: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onUpload,
}) => {
  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center'>
      <div className='bg-white p-5 rounded-lg shadow-lg max-w-sm w-full'>
        <p className='text-lg font-semibold mb-4'>
          We couldn&apos;t find enough images to create your video. Please
          upload at least 10 more images.
        </p>
        <div className='flex justify-around'>
          <button
            onClick={onUpload}
            className='bg-[#636FDD] text-white font-semibold py-2 px-4 rounded hover:bg-[#575fcf] transition-colors'
          >
            UPLOAD
          </button>
          <button
            onClick={onClose}
            className='border border-[#636FDD] text-[#636FDD] font-semibold py-2 px-4 rounded hover:border-transparent hover:bg-[#636FDD] hover:text-white transition-colors'
          >
            NEW TRAILER
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalComponent;
