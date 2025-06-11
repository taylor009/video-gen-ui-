import React, { useEffect, useState, useCallback } from 'react';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { saveAs } from 'file-saver';
import {
  getAllVideos,
  deleteVideo,
  updateVideo,
  scrapeCompass,
  createVideoFromImages,
  Video,
} from '@/services/videoService';
import ReactLoading from 'react-loading';
import { Gallery, Header } from '@/components';
import TrailerAndGallery from '@/pages/gallery/components/TrailerAndGallery.tsx';
import GalleryVideoSetupComponent from '@/pages/gallery/components/GallerySetupComponent.tsx';
import { toast } from 'react-toastify';
import ChooseVibeComponent, {
  VideoDetails,
} from '@/components/media/edit/ChooseVibeComponent';
import axios from 'axios';

interface GalleryPageProps {
  accessToken: string;
}

const GalleryPage: React.FC<GalleryPageProps> = ({ accessToken }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // State for Video Setup Component
  const [step, setStep] = useState(0);
  const [videoDetails, setVideoDetails] = useState<VideoDetails | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [setupError, setSetupError] = useState<string | null>(null);

  const appendVideos = (newVideos: Video[]) => {
    setVideos((prevVideos) => [...prevVideos, ...newVideos]);
    setHasMore(newVideos.length > 0);
    setPage((prevPage) => prevPage + 1);
  };

  useInfiniteScroll({
    sessionToken: accessToken,
    hasMore,
    loading,
    setVideos,
    nextPage: page + 1,
    setLoading,
    appendVideos,
  });

  const loadInitialVideos = useCallback(async () => {
    setLoading(true);
    try {
      const initialVideos = await getAllVideos();
      setVideos(initialVideos);
      setHasMore(initialVideos.length > 0);
    } catch (error) {
      setError(
        'There was an error fetching your videos. Please try again later.',
      );
      toast.error('Error fetching videos. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    loadInitialVideos();
  }, [loadInitialVideos]);

  const handleDownload = (url: string, name: string) => {
    setIsDownloading(true);
    saveAs(url, name);
    setIsDownloading(false);
  };

  const handleDelete = async (videoKey: string) => {
    try {
      console.log('Deleting video:', videoKey);
      await deleteVideo(videoKey);
      setVideos((prevVideos) =>
        prevVideos.filter((video) => video.videoKey !== videoKey),
      );
      toast.success('Video deleted successfully.');
      await loadInitialVideos();
    } catch (error) {
      console.error('Error deleting video:', error);
      setError(
        'There was an error deleting the video. Please try again later.',
      );
      toast.error('Error deleting video. Please try again later.');
    }
  };

  const handleUpdate = async (videoKey: string, data: object) => {
    try {
      const updatedVideo = await updateVideo(videoKey, data);
      setVideos((prevVideos) =>
        prevVideos.map((video) =>
          video.videoKey === videoKey ? updatedVideo : video,
        ),
      );
      toast.success('Video updated successfully.');
    } catch (error) {
      console.error('Error updating video:', error);
      setError(
        'There was an error updating the video. Please try again later.',
      );
      toast.error('Error updating video. Please try again later.');
    }
  };

  const retryLoad = () => {
    setError(null);
    loadInitialVideos();
  };

  const mockActions = {
    handleLike: (videoKey: string) => {
      console.log(`Mock Like video with key: ${videoKey}`);
    },
    handleDelete,
    handleUpdate,
    handleRegenerate: (videoKey: string) => {
      console.log(`Mock Regenerate video with key: ${videoKey}`);
    },
    handleDownload: (url: string, filename: string) => {
      console.log(
        `Mock Download file from url: ${url} with filename: ${filename}`,
      );
    },
    handleShare: (videoKey: string) => {
      console.log(`Mock Share video with key: ${videoKey}`);
    },
    setRegenSelected: (videoKey: string, isSelected: boolean) => {
      console.log(
        `Mock Set video with key: ${videoKey} as ${
          isSelected ? 'selected' : 'not selected'
        }`,
      );
    },
    setSelectedStoryId: (storyId: string | null) => {
      setSelectedStoryId(storyId);
    },
  };

  // Handlers for VideoSetupComponent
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
        setSetupError(null);
      } catch (error) {
        console.error('Error scraping URL:', error);
        if (axios.isAxiosError(error) && error.response?.status === 504) {
          setSetupError(
            'The scrape request timed out. Please select another address option if available, or use a different address altogether if the issue persists.',
          );
        } else {
          setSetupError(
            'An error occurred while scraping the URL. Please try again.',
          );
        }
      } finally {
        setIsLoading(false);
      }
    } else {
      setSetupError('Both selected address and selected URL must be provided');
    }
  };

  const handleVibeSubmit = async (details: VideoDetails): Promise<boolean> => {
    setVideoDetails(details);
    return await handleMakeTrailer(details);
  };

  const handleMakeTrailer = async (details: VideoDetails): Promise<boolean> => {
    setIsRendering(true);
    setLoadingText('Creating your trailer, please wait...');

    try {
      const response = await createVideoFromImages(details);

      if (response.message === 'Video creation started') {
        setLoadingText('Your video is ready!');
        setTimeout(() => {
          setIsRendering(false);
          setLoadingText('');
          setStep(0); // Reset the step to 0 after successful creation
        }, 2000); // Stop showing the message after a short delay
        return true;
      } else {
        throw new Error('Unexpected response message');
      }
    } catch (error) {
      console.error('Error creating trailer:', error);
      setIsRendering(false);
      setLoadingText('');
      if (axios.isAxiosError(error) && error.response?.status === 422) {
        setSetupError(
          "We couldn't find enough images to create your video. Please add more images or choose a different business.",
        );
      } else {
        setSetupError(
          'An error occurred while trying to create your video. Please try again.',
        );
      }
      return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <GalleryVideoSetupComponent
            onVideoSetupComplete={handleVideoSetupComplete}
            isLoading={isLoading}
            error={setupError}
          />
        );
      case 2:
        return (
          <div className='mt-20 px-4 md:px-0'>
            <ChooseVibeComponent
              onSubmitVibe={handleVibeSubmit}
              videoUrl={videoDetails?.videoUrl || ''}
              address={videoDetails?.address || ''}
              onGalleryPage={true} // Pass the prop to indicate it's on the gallery page
            />
          </div>
        );
      default:
        return (
          <GalleryVideoSetupComponent
            onVideoSetupComplete={handleVideoSetupComplete}
            isLoading={isLoading}
            error={setupError}
          />
        );
    }
  };

  if (loading && videos.length === 0) {
    return (
      <div className='flex justify-center items-center min-h-screen'>
        <ReactLoading type='spinningBubbles' color='var(--foreground-color)' />
      </div>
    );
  }

  if (error) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen text-center text-[var(--foreground-color)]'>
        <p>{error}</p>
        <button
          onClick={retryLoad}
          className='mt-4 px-4 py-2 bg-blue-500 text-white rounded'
        >
          Retry
        </button>
      </div>
    );
  }

  if (selectedStoryId) {
    const selectedVideos = videos.filter(
      (video) => video.videoKey === selectedStoryId,
    );

    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-[var(--background-color)]'>
        <TrailerAndGallery
          selectedVideos={selectedVideos}
          actions={mockActions}
          photoBucket={
            process.env.NEXT_PUBLIC_IMAGE_BUCKET || 'editora_image_storage'
          }
          sessionToken={accessToken}
          storyId={selectedStoryId}
        />
      </div>
    );
  }

  return (
    <div className='relative min-h-screen bg-gradient-animation text-[var(--foreground-color)]'>
      <Header />
      <div className='absolute inset-0 bg-gradient-animation from-blue-500 via-purple-500 to-pink-500 opacity-30'></div>
      <main className='flex items-center justify-center min-h-screen'>
        <div className='container mx-auto'>
          <div className='w-full h-16'></div>
          <h1 className='text-center text-6xl font-medium text-[var(--foreground-color)] mt-8'>
            Gallery
          </h1>
          {isRendering && (
            <div className='flex flex-col items-center justify-center mt-8'>
              <ReactLoading
                type='spin'
                color='var(--foreground-color)'
                height={50}
                width={50}
              />
              <p className='text-lg font-semibold text-center mt-4'>
                {loadingText}
              </p>
            </div>
          )}
          <div className='my-8'>{renderStep()}</div>
          <Gallery
            videos={videos}
            onLike={mockActions.handleLike}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
            onRegenerate={mockActions.handleRegenerate}
            onDownload={handleDownload}
            onEdit={mockActions.setSelectedStoryId}
            onShare={mockActions.handleShare}
            setRegenSelected={mockActions.setRegenSelected}
            isDownloading={isDownloading}
            handleDownload={mockActions.handleDownload}
          />
          {loading && (
            <div className='flex justify-center items-center min-h-screen'>
              <ReactLoading
                type='spinningBubbles'
                color='var(--foreground-color)'
              />
            </div>
          )}
          <div id='load-more-trigger' className='w-full h-10'></div>
        </div>
      </main>
    </div>
  );
};

export const getServerSideProps = withPageAuthRequired();

export default GalleryPage;
