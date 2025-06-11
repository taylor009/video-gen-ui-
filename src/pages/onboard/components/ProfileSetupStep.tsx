import React, { useState } from 'react';
import PropTypes from 'prop-types';
import IndustryDropdown from './ui/IndustryDropdown';
import { UserProfile } from '@auth0/nextjs-auth0/client';

interface ProfileSetupStepProps {
  name: string;
  setName: (value: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  step: number;
  industry: string;
  setIndustry: (value: string) => void;
  otherIndustry: string;
  setOtherIndustry: (value: string) => void;
  user: UserProfile | undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateUser: (userId: string, data: any) => Promise<void>;
}

const ProfileSetupStep: React.FC<ProfileSetupStepProps> = ({
  name,
  setName,
  nextStep,
  prevStep,
  industry,
  setIndustry,
  otherIndustry,
  setOtherIndustry,
  user,
  updateUser,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDropdownToggle = (isOpen: boolean) => {
    setDropdownOpen(isOpen);
  };

  const handleNextStep = async () => {
    const updatedUser: {
      name?: string;
      user_metadata?: { industry: string };
    } = {
      user_metadata: {
        industry: industry === 'Other' ? otherIndustry : industry,
      },
    };

    if (user?.sub?.startsWith('auth0|') && !name.trim()) {
      setError('Please enter a name.');
      return;
    } else if (user?.sub?.startsWith('google-oauth2|') && !name.trim()) {
      updatedUser.name = user.name || '';
    } else if (name.trim()) {
      updatedUser.name = name;
    }

    if (user?.sub) {
      try {
        await updateUser(user.sub, updatedUser);
        nextStep();
      } catch (error) {
        console.error('Failed to update user:', error);
        setError('Failed to update user. Please try again.');
      }
    } else {
      console.error('Invalid user ID:', user?.sub);
    }
  };

  return (
    <div className='bg-gradient-animation relative flex flex-col p-8 space-y-6 rounded-3xl w-full max-w-md lg:max-w-lg'>
      <h1
        className='text-4xl font-bold text-center mb-4'
        style={{ color: 'var(--foreground-color)' }}
      >
        Setup Your Profile
      </h1>
      <p
        className='text-center text-sm mb-4'
        style={{ color: 'var(--foreground-color)' }}
      >
        {user?.sub?.startsWith('auth0|') &&
          'If you signed up with email, please set a name.'}
        {user?.sub?.startsWith('google-oauth2|') &&
          'If you signed up with Google, your profile name will be used but you can update it.'}
      </p>
      <div className='space-y-4'>
        <input
          onChange={(e) => setName(e.target.value)}
          className='w-full p-3 text-lg border-gray-300 rounded-md backdrop-blur-md'
          type='text'
          placeholder={`Current Name: ${user?.name || ''}`}
          style={{
            color: 'var(--foreground-color)',
            backgroundColor: 'var(--background-color)',
          }}
        />
      </div>
      <IndustryDropdown
        industry={industry}
        setIndustry={setIndustry}
        otherIndustry={otherIndustry}
        setOtherIndustry={setOtherIndustry}
        handleDropdownToggle={handleDropdownToggle}
        dropdownOpen={dropdownOpen}
      />
      {error && <p className='text-red-500 text-center'>{error}</p>}
      <div
        className='flex justify-between mt-4'
        style={{ marginTop: dropdownOpen ? '16rem' : '1rem' }}
      >
        <button
          className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[100px]'
          onClick={prevStep}
        >
          Back
        </button>
        <button
          className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[100px]'
          onClick={handleNextStep}
        >
          Next
        </button>
      </div>
    </div>
  );
};

ProfileSetupStep.propTypes = {
  setName: PropTypes.func.isRequired,
  nextStep: PropTypes.func.isRequired,
  prevStep: PropTypes.func.isRequired,
  step: PropTypes.number.isRequired,
  industry: PropTypes.string.isRequired,
  setIndustry: PropTypes.func.isRequired,
  otherIndustry: PropTypes.string.isRequired,
  setOtherIndustry: PropTypes.func.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string,
    sub: PropTypes.string,
  }),
  updateUser: PropTypes.func.isRequired,
};

export default ProfileSetupStep;
