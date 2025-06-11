// pages/index.tsx
'use client';
import React from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/common/navigation/Header';
import Title from '@/pages/landing/components/LandingTitle';
import ActionButton from '@/pages/landing/components/ActionButton';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';

const HomePage = () => {
  const router = useRouter();

  const navigate = (path: string) => {
    router.push(path).then(() => {
      console.log('Page transition to ' + path + ' completed');
    });
  };

  return (
    <div className='relative w-full min-h-screen bg-gradient-animation text-[var(--foreground-color)] overflow-hidden'>
      <Header />
      <div className='absolute inset-0 bg-gradient-animation from-blue-500 via-purple-500 to-pink-500 opacity-30 z-0'></div>
      <main className='container mx-auto flex flex-col items-center pt-40 z-10'>
        <Title text='Elevating Real Estate Listings, One Video at a Time' />
        <div className='flex flex-col items-center mt-16'>
          <ActionButton
            onClick={() => navigate('/listing?source=realEstate')}
            label='CREATE WITH URL'
          />
          {/*<div className='my-4 text-[var(--foreground-color)]/70'>OR</div>*/}
          {/*<ActionButton*/}
          {/*  onClick={() => navigate('/create')}*/}
          {/*  label='CREATE WITH UPLOADS'*/}
          {/*/>*/}
        </div>
      </main>
    </div>
  );
};

export const getServerSideProps = withPageAuthRequired();

export default HomePage;
