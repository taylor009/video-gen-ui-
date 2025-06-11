import React from 'react';

interface AudienceFrequencyStepProps {
  targetAudience: string;
  setTargetAudience: (value: string) => void;
  postingFrequency: string;
  setPostingFrequency: (value: string) => void;
  handleProfileSubmit: () => void;
  prevStep: () => void;
}

const AudienceFrequencyStep: React.FC<AudienceFrequencyStepProps> = ({
  targetAudience,
  setTargetAudience,
  postingFrequency,
  setPostingFrequency,
  handleProfileSubmit,
  prevStep,
}) => (
  <div className='space-y-6'>
    <h1 className='text-4xl font-bold text-center text-white mb-4'>
      Audience and Frequency
    </h1>
    <input
      onChange={(e) => setTargetAudience(e.target.value)}
      className='w-full p-3 text-lg border-gray-300 bg-white bg-opacity-80 text-white rounded-md backdrop-blur-md'
      type='text'
      placeholder='Target Audience'
      value={targetAudience}
    />
    <input
      onChange={(e) => setPostingFrequency(e.target.value)}
      className='w-full p-3 text-lg border-gray-300 bg-white bg-opacity-80 text-white rounded-md backdrop-blur-md'
      type='text'
      placeholder='Frequency of Posting'
      value={postingFrequency}
    />
    <div className='flex justify-between mx-auto'>
      <button
        className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-1/3'
        onClick={prevStep}
      >
        Back
      </button>
      <button
        className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-1/3'
        onClick={handleProfileSubmit}
      >
        Complete Setup
      </button>
    </div>
  </div>
);

export default AudienceFrequencyStep;
