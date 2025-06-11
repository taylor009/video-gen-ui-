import React from 'react';
import { FiEdit, FiRefreshCw, FiHeart } from 'react-icons/fi';

interface VideoActionButtonsProps {
  videoKey: string;
  handleRegenSelected: (videoKey: string, isSelected: boolean) => void;
  handleUpdateClick: () => void;
  handleLikeClick: (videoKey: string) => void;
}

const VideoActionButtons: React.FC<VideoActionButtonsProps> = ({
  videoKey,
  handleRegenSelected,
  handleUpdateClick,
  handleLikeClick,
}) => (
  <div className='flex flex-row justify-around mb-2 p-2'>
    <button
      onClick={() => handleRegenSelected(encodeURIComponent(videoKey), true)}
    >
      <FiRefreshCw
        size={30}
        className='text-gray-500 hover:text-teal-500 transition-all duration-300'
      />
    </button>
    <button onClick={handleUpdateClick}>
      <FiEdit
        size={30}
        className='text-gray-500 hover:text-teal-500 transition-all duration-300'
      />
    </button>
    <button onClick={() => handleLikeClick(encodeURIComponent(videoKey))}>
      <FiHeart
        size={30}
        className='text-gray-500 hover:text-teal-500 transition-all duration-300'
      />
    </button>
  </div>
);

export default VideoActionButtons;
