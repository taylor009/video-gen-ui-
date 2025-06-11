import React, { useState } from 'react';
import { useRouter } from 'next/router';
import ReactLoading from 'react-loading';

export interface VideoDetails {
  title: string;
  theme: string;
  description: string;
  address: string;
  videoUrl: string;
}

interface ChooseVibeComponentProps {
  onSubmitVibe: (details: VideoDetails) => Promise<boolean>;
  address: string;
  videoUrl: string;
  onGalleryPage?: boolean;
}

export const ChooseVibeComponent: React.FC<ChooseVibeComponentProps> = ({
  onSubmitVibe,
  address,
  videoUrl,
  onGalleryPage = false,
}) => {
  const [title, setTitle] = useState('Sample video Title');
  const [theme, setTheme] = useState('chill');
  const [description, setDescription] = useState('Sample video description');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null); // Added error state
  const router = useRouter();

  const handleSubmit = async () => {
    const details = {
      title,
      theme,
      description,
      address,
      videoUrl,
    };
    setIsSubmitting(true);
    try {
      const success = await onSubmitVibe(details);
      setIsSubmitting(false);

      if (success && !onGalleryPage) {
        router.replace('/gallery');
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setError(error.message);
      setIsSubmitting(false);
    }
  };

  const handleThemeSelection = (selectedTheme: string) => {
    setTheme(selectedTheme);
  };

  return (
    <div className='p-8 bg-white dark:bg-gray-800 bg-opacity-90 backdrop-blur-lg rounded-lg shadow-xl max-w-xl mx-auto'>
      <h2 className='text-3xl font-bold mb-6 text-gray-900 dark:text-white text-center'>
        Choose Your Vibe
      </h2>
      <div className='text-center mb-8'>
        <p className='text-sm text-gray-700 dark:text-gray-300'>
          Address: {address}
        </p>
        <p className='text-sm text-gray-700 dark:text-gray-300'>
          Video URL: {videoUrl}
        </p>
      </div>
      <div className='mb-6'>
        <label className='block text-sm font-medium mb-2 text-gray-900 dark:text-gray-200'>
          Title:
        </label>
        <input
          type='text'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='form-input mt-1 py-3 px-4 block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white focus:border-blue-500 focus:ring-blue-500 transition-all duration-300'
        />
      </div>
      <div className='mb-6'>
        <label className='block text-sm font-medium mb-2 text-gray-900 dark:text-gray-200'>
          Subtitles:
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className='form-textarea mt-1 py-3 px-4 block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white focus:border-blue-500 focus:ring-blue-500 transition-all duration-300'
        />
      </div>
      <div className='mb-6'>
        <label className='block text-sm font-medium mb-2 text-gray-900 dark:text-gray-200'>
          Theme:
        </label>
        <div className='flex justify-center space-x-6'>
          <button
            onClick={() => handleThemeSelection('chill')}
            className={`py-3 px-4 rounded-lg shadow-sm transition-all duration-300 ${
              theme === 'chill'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white'
            }`}
          >
            Chill
          </button>
          <button
            onClick={() => handleThemeSelection('fun')}
            className={`py-3 px-4 rounded-lg shadow-sm transition-all duration-300 ${
              theme === 'fun'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white'
            }`}
          >
            Fun
          </button>
          <button
            onClick={() => handleThemeSelection('exciting')}
            className={`py-3 px-4 rounded-lg shadow-sm transition-all duration-300 ${
              theme === 'exciting'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white'
            }`}
          >
            Exciting
          </button>
        </div>
      </div>
      {isSubmitting ? (
        <div className='flex flex-col items-center mt-4'>
          <ReactLoading
            type='spin'
            color='var(--foreground-color)'
            height={50}
            width={50}
          />
          <p className='text-lg font-semibold text-center mt-4'>
            Creating your trailer, please wait...
          </p>
        </div>
      ) : (
        <button
          onClick={handleSubmit}
          className='mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-colors duration-300 ease-in-out w-full'
        >
          Create Trailer
        </button>
      )}
      {error && (
        <div className='text-red-600 dark:text-red-400 mt-2 text-sm'>
          Error: {error}
        </div>
      )}
    </div>
  );
};

export default ChooseVibeComponent;
