// utils/auth.ts
import { GetServerSideProps } from 'next';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';

const withLogging = (gssp: GetServerSideProps) => {
  // Return a new function that wraps the original getServerSideProps
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return async (context: any) => {
    try {
      console.log('Executing getServerSideProps:', context.req.url);
      const result = await gssp(context);
      console.log('Completed getServerSideProps:', result);
      return result;
    } catch (error) {
      console.error('Error in getServerSideProps:', error);
      throw error;
    }
  };
};

export const getServerSideProps = withLogging(withPageAuthRequired());
