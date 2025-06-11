'use client';

import React, { useState, useEffect } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/router';
// import { ThemeToggle } from '@/components';
import { updateUser } from '@/services/auth0Service';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import Header from '@/components/common/navigation/Header';

function ProfileUpdatePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { user, error: userError, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (userError || !user) {
      router.push('/login');
      return;
    }

    setName(user.name || '');
    setEmail(user.email || '');
  }, [user, isLoading, userError, router]);

  const handleUpdateProfile = async () => {
    if (!user?.sub) {
      setError('User is not defined or does not have a valid sub property');
      return;
    }

    const updatedUser: {
      name?: string;
      email?: string;
    } = {};

    if (user.sub.startsWith('auth0|')) {
      if (!email.trim()) {
        setError('Please enter an email.');
        return;
      }
      updatedUser.email = email;
    } else if (!name.trim()) {
      setError('Please enter a name.');
      return;
    } else {
      updatedUser.name = name;
    }

    try {
      await updateUser(user.sub, updatedUser);
      router.push('/profile'); // Redirect to the profile page or any other desired page
    } catch (error) {
      console.error('Failed to update user:', error);
      setError('Failed to update user. Please try again.');
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className='relative flex items-center justify-center min-h-screen bg-[var(--background-color)] text-[var(--foreground-color)] overflow-hidden'>
      <Header />
      <div className='absolute inset-0 w-full h-full bg-gradient-animation from-blue-500 via-purple-500 to-pink-500 opacity-30 z-0'></div>
      <div className='relative z-10 flex flex-col items-center justify-center p-8 space-y-8 bg-white bg-opacity-10 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-md lg:max-w-lg'>
        <h1
          className='text-4xl font-bold text-center mb-4'
          style={{ color: 'var(--foreground-color)' }}
        >
          Update Your Profile
        </h1>
        {user?.sub?.startsWith('auth0|') ? (
          <div className='space-y-4'>
            <label
              className='text-lg font-semibold text-center block'
              htmlFor='email'
            >
              Current Email:
            </label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              className='w-full p-3 text-lg border-gray-300 rounded-md backdrop-blur-md'
              type='email'
              placeholder={`${user.email || ''}`}
              style={{
                color: 'var(--foreground-color)',
                backgroundColor: 'var(--background-color)',
              }}
            />
            <div className='space-y-4'>
              <label
                className='text-lg font-semibold text-center block'
                htmlFor='email'
              >
                Current Name:
              </label>
              <input
                onChange={(e) => setName(e.target.value)}
                className='w-full p-3 text-lg border-gray-300 rounded-md backdrop-blur-md'
                type='text'
                placeholder={`${user?.name || ''}`}
                style={{
                  color: 'var(--foreground-color)',
                  backgroundColor: 'var(--background-color)',
                }}
              />
            </div>
          </div>
        ) : (
          <div className='space-y-4'>
            <label
              className='text-lg font-semibold text-center block'
              htmlFor='email'
            >
              Current Name:
            </label>
            <input
              onChange={(e) => setName(e.target.value)}
              className='w-full p-3 text-lg border-gray-300 rounded-md backdrop-blur-md'
              type='text'
              placeholder={`${user?.name || ''}`}
              style={{
                color: 'var(--foreground-color)',
                backgroundColor: 'var(--background-color)',
              }}
            />
          </div>
        )}
        {error && <p className='text-red-500 text-center'>{error}</p>}
        <button
          className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 min-w-[100px]'
          onClick={handleUpdateProfile}
        >
          Update
        </button>
        {/*<ThemeToggle />*/}
      </div>
      <style>{`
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

export default ProfileUpdatePage;
