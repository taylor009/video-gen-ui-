'use client';

import React from 'react';
import styles from '../styles/login/login.module.scss';
import { useUser } from '@auth0/nextjs-auth0/client';
import LoginPage from './login';
import Authenticate from '@/pages/authenticate';

export default function Home() {
  const { user, error, isLoading } = useUser();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>{error.message}</div>;

  return (
    <div className={styles.container}>
      {!user ? <LoginPage /> : <Authenticate />}
    </div>
  );
}
