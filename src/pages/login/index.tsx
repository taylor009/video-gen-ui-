'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0/client';
import { ThemeToggle } from '@/components';

const Loading = () => (
  <div className='flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-600 to-purple-600 text-white'>
    <div className='text-lg'>Loading...</div>
  </div>
);

const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className='flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-600 to-purple-600 text-white'>
    <div className='text-lg'>{message}</div>
  </div>
);

const LoginButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    onClick={onClick}
    className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-[var(--button-text-color)] rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300'
  >
    Login
  </button>
);

const LoginPage = () => {
  const { user, error, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (user && user?.sub) {
      router.push('/authenticate');
    }
  }, [user, router]);

  const handleLogin = async () => {
    try {
      await router.push('/api/auth/login');
    } catch (err) {
      console.error('Login failed', err);
    }
  };

  if (isLoading) return <Loading />;
  if (error) return <ErrorMessage message={error.message} />;

  return (
    <div className='fixed inset-0 flex items-center justify-center min-h-screen bg-[var(--background-color)]'>
      <div className='absolute inset-0 w-full h-full bg-gradient-animation from-blue-500 via-purple-500 to-pink-500 opacity-30 z-0'></div>
      <div className='relative z-10 flex flex-col items-center justify-center p-8 space-y-8 bg-white bg-opacity-10 backdrop-blur-md rounded-3xl shadow-2xl'>
        <div className='text-center'>
          <h2
            className='text-5xl font-extrabold leading-tight'
            style={{ color: 'var(--foreground-color)' }}
          >
            editora.ai
          </h2>
          <ThemeToggle />
          <p
            className='mt-2 text-lg'
            style={{ color: 'var(--foreground-color)' }}
          >
            Sign in to continue
          </p>
        </div>
        <div className='flex justify-center mt-8'>
          <LoginButton onClick={handleLogin} />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
