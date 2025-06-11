import { type NextApiRequest, type NextApiResponse } from 'next';
import { handleLogin } from '@auth0/nextjs-auth0';

/**
 * Signup API route handler.
 * Initiates an Auth0 login flow with a hint for displaying the signup tab.
 *
 * @param {NextApiRequest} req - The Next.js API request object.
 * @param {NextApiResponse} res - The Next.js API response object.
 * @returns {Promise<void>} - A promise that resolves when the response is sent.
 */
export default async function signup(
  req: NextApiRequest,
  res: NextApiResponse,
): Promise<void> {
  const maxRetries = 3; // Set a maximum retry limit
  const retryCount = req.query.retryCount ? Number(req.query.retryCount) : 0;

  if (retryCount >= maxRetries) {
    res.status(429).send('Too Many Requests'); // Return a 429 Too Many Requests status

    return;
  }

  try {
    await handleLogin(req, res, {
      authorizationParams: {
        screen_hint: 'signup',
      },
    });
  } catch (error) {
    const nextRetryCount = retryCount + 1;

    if (error) {
      console.error(error);
      // Redirect with incremented retryCount
      res.redirect(`/api/auth/signup?retryCount=${nextRetryCount}`);
    } else {
      console.error('An unknown error occurred:', error);
      // Redirect with incremented retryCount
      res.redirect(`/api/auth/signup?retryCount=${nextRetryCount}`);
    }
  }
}
