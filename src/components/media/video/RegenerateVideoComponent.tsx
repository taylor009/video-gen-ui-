import React from 'react';
import { useDispatch } from 'react-redux';
import { regenerateVideoStart } from '@/redux/videos/actions';

interface RegenerateVideoComponentProps {
  videoId: string;
  sessionToken: string;
}

const RegenerateVideoComponent: React.FC<RegenerateVideoComponentProps> = ({
  videoId,
  sessionToken,
}) => {
  const dispatch = useDispatch();

  const handleRegenerate = () => {
    dispatch(regenerateVideoStart(videoId, sessionToken));
  };

  return (
    <button
      className='relative z-10 mt-4 py-4 px-6 border border-gray-300 rounded-md shadow-sm text-sm font-semibold text-gray-200 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 w-full'
      onClick={handleRegenerate}
    >
      Regenerate Video
    </button>
  );
};

export default RegenerateVideoComponent;
