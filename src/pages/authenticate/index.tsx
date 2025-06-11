import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import ReactLoading from 'react-loading';
import { useUser } from '@auth0/nextjs-auth0/client';
import { getAllUsers } from '@/services/auth0Service.ts';

const Authenticate: React.FC = () => {
  const { user, error, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const checkUserLogins = async () => {
      if (error) {
        console.error(error);
        router.replace('/login');
        return;
      }

      if (user?.sub) {
        try {
          const allUsers = await getAllUsers();
          const matchedUser = allUsers.find(
            (u: { user_id: string }) => u.user_id === user.sub,
          );

          if (matchedUser) {
            if (matchedUser.logins_count < 2) {
              router.replace('/onboard');
            } else {
              router.replace('/landing');
            }
          } else {
            router.replace('/login');
          }
        } catch (err) {
          console.error('Error fetching users:', err);
          router.replace('/login');
        }
      } else {
        router.replace('/login');
      }
    };

    checkUserLogins();
  }, [user, isLoading, error, router]);

  return (
    <div className='fixed inset-0 flex items-center justify-center min-h-screen bg-gradient-animation text-[var(--foreground-color)] overflow-hidden'>
      <div className='absolute inset-0 bg-gradient-animation opacity-30 z-0'></div>
      <div className='flex flex-col items-center justify-center h-full z-10'>
        <ReactLoading type='spinningBubbles' color='var(--foreground-color)' />
      </div>
    </div>
  );
};

export default Authenticate;
