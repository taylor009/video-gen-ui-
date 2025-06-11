import React from 'react';

interface VideoDetailsProps {
  title: string;
  description: string;
  date: string;
  theme: string;
}

const VideoDetails: React.FC<VideoDetailsProps> = ({
  title,
  description,
  date,
  theme,
}) => (
  <div
    className={`px-4 pb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}
  >
    <h2 className='text-lg font-semibold'>{title}</h2>
    <p className='text-sm mt-1'>{description}</p>
    <p className='text-sm'>{date}</p>
  </div>
);

export default VideoDetails;
