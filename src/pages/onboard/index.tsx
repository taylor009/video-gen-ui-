'use client';

import React, { useState, useEffect } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/router';
import ProfileSetupStep from '@/pages/onboard/components/ProfileSetupStep';
import TeamCreationStep from '@/pages/onboard/components/TeamCreationStep';
import { ThemeToggle } from '@/components';
import {
  createOrganization,
  updateUser,
  addMember,
} from '@/services/auth0Service';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';

function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [firstName, setFirstName] = useState('');
  const [industry, setIndustry] = useState('');
  const [otherIndustry, setOtherIndustry] = useState('');
  const [teamName, setTeamName] = useState('');
  const { user, error, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (error || !user) {
      router.push('/login');
    }
  }, [user, isLoading, error, router]);

  const handleProfileSubmit = async () => {
    try {
      await updateUser(user?.sub as string, {
        name: firstName,
        user_metadata: {
          industry: industry === 'Other' ? otherIndustry : industry,
        },
      });
      router.push('/landing');
    } catch (err) {
      console.error('Error updating user profile:', err);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const nextStep = () => {
    setStep(step + 1);
  };

  const handleSkipTeamCreation = () => {
    setStep(3); // Skip to the profile setup step
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className='flex flex-col items-center space-y-4'>
            <h1
              className='text-4xl font-bold text-center mb-4'
              style={{ color: 'var(--foreground-color)' }}
            >
              Welcome to the Onboarding Process
            </h1>
            <p
              className='text-center text-lg'
              style={{ color: 'var(--foreground-color)' }}
            >
              Would you like to create a team or proceed as an individual?
            </p>
            <div className='flex space-x-4'>
              <button
                className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-[var(--button-text-color)] rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[100px]'
                onClick={nextStep}
              >
                Create a Team
              </button>
              <button
                className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-[var(--button-text-color)] rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[100px]'
                onClick={handleSkipTeamCreation}
              >
                Proceed as Individual
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <TeamCreationStep
            teamName={teamName}
            setTeamName={setTeamName}
            nextStep={nextStep}
            createOrganization={createOrganization}
            addMember={addMember}
            updateUser={updateUser}
            user={user}
          />
        );
      case 3:
        return (
          <ProfileSetupStep
            nextStep={handleProfileSubmit}
            step={step}
            industry={industry}
            setIndustry={setIndustry}
            otherIndustry={otherIndustry}
            setOtherIndustry={setOtherIndustry}
            prevStep={prevStep}
            updateUser={updateUser}
            user={user}
            name={firstName}
            setName={setFirstName}
          />
        );
      default:
        return <div>Step not found!</div>;
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className='relative flex items-center justify-center min-h-screen bg-[var(--background-color)] text-[var(--foreground-color)] overflow-hidden'>
      <div className='absolute inset-0 w-full h-full bg-gradient-animation from-blue-500 via-purple-500 to-pink-500 opacity-30 z-0'></div>
      <div className='relative z-10 flex flex-col items-center justify-center p-8 space-y-8 bg-white bg-opacity-10 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-md lg:max-w-lg'>
        {renderStepContent()}
        <ThemeToggle />
      </div>
      {/* eslint-disable-next-line react/no-unknown-property */}
      <style jsx>{`
        .bg-gradient-animation {
          background-size: 400% 400%;
          animation: gradientAnimation 15s ease infinite;
        }
        @keyframes gradientAnimation {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
}

export const getServerSideProps = withPageAuthRequired();

export default OnboardingPage;
