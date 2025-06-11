import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import Header from '@/components/common/navigation/Header';
import { createVideoFromImages, scrapeCompass } from '@/services/videoService';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import VideoSetupComponent from '@/components/media/input/VideoSetupComponent';
import ChooseVibeComponent from '@/components/media/edit/ChooseVibeComponent';

interface VideoDetails {
  title: string;
  theme: string;
  description: string;
  address: string;
  videoUrl: string;
}

const CreateTrailerPage: React.FC = () => {
  const router = useRouter();
  const { source } = router.query;
  const [step, setStep] = useState(0);
  const [videoDetails, setVideoDetails] = useState<VideoDetails | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (source && step === 0) {
      const newStep = source === 'realEstate' ? 1 : 0;
      setStep(newStep);
    }
  }, [source, step]);

  const handleMakeTrailer = async (details: VideoDetails): Promise<boolean> => {
    setIsRendering(true);
    setLoadingText('Creating your trailer, please wait...');

    try {
      const response = await createVideoFromImages(details);

      if (response.message === 'Video creation started') {
        setLoadingText('Your video is ready! Redirecting to the gallery...');
        setTimeout(() => {
          router.replace('/gallery');
        }, 2000); // Redirect to the gallery after a short delay
        return true;
      } else {
        throw new Error('Unexpected response message');
      }
    } catch (error) {
      console.error('Error creating trailer:', error);
      setIsRendering(false);
      setLoadingText('');
      if (axios.isAxiosError(error) && error.response?.status === 422) {
        setError(
          "We couldn't find enough images to create your video. Please add more images or choose a different business.",
        );
      } else {
        setError(
          'An error occurred while trying to create your video. Please try again.',
        );
      }
      return false;
    }
  };

  const handleVideoSetupComplete = async (
    selectedAddress?: string,
    selectedUrl?: string,
  ) => {
    if (selectedUrl && selectedAddress) {
      setIsLoading(true);
      try {
        await scrapeCompass({ url: selectedUrl, address: selectedAddress });
        setVideoDetails({
          title: 'Sample video Title',
          theme: 'chill',
          description: 'Sample video description',
          address: selectedAddress,
          videoUrl: selectedUrl,
        });
        setStep(2);
        setError(null);
      } catch (error) {
        console.error('Error scraping URL:', error);
        if (axios.isAxiosError(error) && error.response?.status === 504) {
          setError(
            'The scrape request timed out. Please select another address option if available, or use a different address altogether if the issue persists.',
          );
        } else {
          setError(
            'An error occurred while scraping the URL. Please try again.',
          );
        }
      } finally {
        setIsLoading(false);
      }
    } else {
      setError('Both selected address and selected URL must be provided');
    }
  };

  const handleVibeSubmit = async (details: VideoDetails): Promise<boolean> => {
    setVideoDetails(details);
    return await handleMakeTrailer(details);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <VideoSetupComponent
            onVideoSetupComplete={handleVideoSetupComplete}
            isLoading={isLoading}
            error={error}
          />
        );
      case 2:
        return (
          <>
            <Header />
            <div className='mt-20 px-4 md:px-0'>
              <ChooseVibeComponent
                onSubmitVibe={handleVibeSubmit}
                videoUrl={videoDetails?.videoUrl || ''}
                address={videoDetails?.address || ''}
              />
            </div>
          </>
        );
      case 3:
        return (
          <div>
            <Header />
            <div className='text-center mt-20'>
              <p className='text-lg text-white'>
                Your trailer is being created, please wait...
              </p>
            </div>
          </div>
        );
      default:
        return (
          <VideoSetupComponent
            onVideoSetupComplete={handleVideoSetupComplete}
            isLoading={isLoading}
            error={error}
          />
        );
    }
  };

  return (
    <div className='relative w-full min-h-screen bg-gradient-animation text-[var(--foreground-color)] overflow-hidden'>
      <div className='absolute inset-0 bg-gradient-animation from-blue-500 via-purple-500 to-pink-500 opacity-30 z-0'></div>
      <Header />
      <div className='container mx-auto pt-20 px-4 md:px-0 z-10'>
        {isRendering && (
          <div className='mb-4'>
            <p className='text-white text-center'>{loadingText}</p>
          </div>
        )}
        {renderStep()}
      </div>
    </div>
  );
};

export const getServerSideProps = withPageAuthRequired();

export default CreateTrailerPage;
