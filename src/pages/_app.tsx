import React, { ReactElement } from 'react';
import type { AppProps } from 'next/app';
import { Provider } from 'react-redux';
import { store } from '@/redux/store';
import { ThemeProvider } from 'next-themes';
import { TrailerCreationProvider } from '@/context/TrailerCreationContext';
import { UserProvider } from '@auth0/nextjs-auth0/client';
import { useIdleTimer } from 'react-idle-timer';
import { useRouter } from 'next/router';
import '../styles/BackgroundGradientAnimation.module.css';
import '../styles/global.css';

export default function App({
  Component,
  pageProps,
}: AppProps): ReactElement<AppProps> {
  const router = useRouter();

  const signOutAuth0 = async () => {
    try {
      await router.push('/api/auth/logout');
    } catch (error) {
      console.error(error);
    }
  };

  useIdleTimer({
    timeout: 1000 * 60 * 15,
    onIdle: signOutAuth0,
  });

  return (
    <UserProvider>
      <Provider store={store}>
        <ThemeProvider attribute='class' disableTransitionOnChange>
          <TrailerCreationProvider>
            <div className='montserrat'>
              <Component {...pageProps} />
            </div>
          </TrailerCreationProvider>
        </ThemeProvider>
      </Provider>
    </UserProvider>
  );
}
