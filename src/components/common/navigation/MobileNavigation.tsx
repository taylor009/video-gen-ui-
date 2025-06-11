import React from 'react';
import { useRouter } from 'next/router';
import { UserProfile } from '@auth0/nextjs-auth0/client';
import { ThemeToggle } from '@/components';

const MobileNavigation = ({
  user,
  handleLogout,
}: {
  user: UserProfile | null;
  handleLogout: () => void;
}) => {
  const router = useRouter();

  const navigate = (path: string) => {
    router.push(path);
  };

  return (
    <div className='flex flex-col space-y-4 px-4 py-4 bg-[var(--background-color)]'>
      <button
        onClick={() => navigate('/landing')}
        className='text-sm font-medium text-[var(--foreground-color)]'
      >
        Home
      </button>
      {user && (
        <>
          <button
            onClick={() => navigate('/gallery')}
            className='text-sm font-medium text-[var(--foreground-color)]'
          >
            Gallery
          </button>
          <button
            onClick={() => navigate('/profile')}
            className='text-sm font-medium text-[var(--foreground-color)]'
          >
            Profile
          </button>
          <button
            onClick={handleLogout}
            className='text-sm font-medium text-[var(--foreground-color)]'
          >
            Logout
          </button>
        </>
      )}
      {!user && (
        <button
          onClick={() => navigate('/login')}
          className='text-sm font-medium text-[var(--foreground-color)]'
        >
          Login
        </button>
      )}
      <div className='mt-4'>
        <ThemeToggle />
      </div>
    </div>
  );
};

export default MobileNavigation;
