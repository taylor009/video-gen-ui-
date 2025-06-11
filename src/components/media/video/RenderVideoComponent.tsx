import React, { useState } from 'react';

export interface VideoDetails {
  title: string;
  theme: string;
  description: string;
  address: string;
  videoUrl: string;
}

interface RenderVideoComponentProps {
  videoOptions: VideoDetails;
  onMakeTrailer: (title: string, theme: string) => void;
}

const RenderVideoComponent: React.FC<RenderVideoComponentProps> = ({
  videoOptions,
  onMakeTrailer,
}) => {
  const [title, setTitle] = useState(videoOptions.title);
  const [theme, setTheme] = useState(videoOptions.theme);

  const handleMakeTrailer = () => {
    onMakeTrailer(title, theme);
  };

  return (
    <div className='p-8 bg-white dark:bg-gray-800 bg-opacity-10 backdrop-blur-md rounded-lg shadow-xl'>
      <h2 className='text-2xl font-semibold mb-6 text-gray-900 dark:text-white text-center'>
        Render Video
      </h2>
      <div className='text-center mb-4'>
        <p>Address: {videoOptions.address}</p>
        <p>Video URL: {videoOptions.videoUrl}</p>
      </div>
      <div className='mb-4'>
        <label className='block text-sm font-bold mb-2 text-gray-900 dark:text-gray-200'>
          Title:
        </label>
        <input
          type='text'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='form-input mt-1 py-3 px-4 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 shadow-sm text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500 transition-all duration-300'
        />
      </div>
      <div className='mb-4'>
        <label className='block text-sm font-bold mb-2 text-gray-900 dark:text-gray-200'>
          Theme:
        </label>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className='form-select mt-1 py-3 px-4 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 shadow-sm text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500 transition-all duration-300'
        >
          <option value='chill'>Chill</option>
          <option value='fun'>Fun</option>
          <option value='exciting'>Exciting</option>
        </select>
      </div>
      <button
        onClick={handleMakeTrailer}
        className='mt-4 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors duration-300 ease-in-out'
      >
        Make Trailer
      </button>
    </div>
  );
};

export default RenderVideoComponent;
