import React from 'react';

interface VideoDetailsStepProps {
  videoPurpose: string;
  setVideoPurpose: (value: string) => void;
  videoStyle: string;
  setVideoStyle: (value: string) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const VideoDetailsStep: React.FC<VideoDetailsStepProps> = ({
  videoPurpose,
  setVideoPurpose,
  videoStyle,
  setVideoStyle,
  nextStep,
  prevStep,
}) => (
  <div className='space-y-6'>
    <h1 className='text-4xl font-bold text-center text-white mb-4'>
      Video Details
    </h1>
    <input
      onChange={(e) => setVideoPurpose(e.target.value)}
      className='w-full p-3 text-lg border-gray-300 bg-white bg-opacity-80 text-white rounded-md backdrop-blur-md'
      type='text'
      placeholder='Purpose of Your Videos'
      value={videoPurpose}
    />
    <input
      onChange={(e) => setVideoStyle(e.target.value)}
      className='w-full p-3 text-lg border-gray-300 bg-white bg-opacity-80 text-white rounded-md backdrop-blur-md'
      type='text'
      placeholder='Preferred Video Style'
      value={videoStyle}
    />
    <div className='flex justify-between'>
      <button
        className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-1/3 mr-2'
        onClick={prevStep}
      >
        Back
      </button>
      <button
        className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-1/3'
        onClick={nextStep}
      >
        Next
      </button>
    </div>
  </div>
);

export default VideoDetailsStep;
