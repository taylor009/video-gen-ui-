import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import EditVideoModal from '@/components/media/edit/EditVideoModal';
import { Video } from '@/services/videoService';
import VideoActionButtons from '@/components/common/elements/cards/VideoCardButton.tsx';
import VideoDetails from '@/components/common/elements/cards/VideoCardDetails.tsx';
import VideoPlayer from '@/components/common/elements/cards/VideoCardPlayer.tsx';
import VideoMenu from '@/components/common/elements/cards/VideoCardMenu.tsx';

interface CardProps {
  video: Video;
  setRegenSelected: (videoKey: string, isSelected: boolean) => void;
  handleDownload: (url: string, filename: string) => void;
  isDownloading: boolean;
  onLike: (videoKey: string) => void;
  onDelete: (videoKey: string) => void;
  onShare: (videoKey: string) => void;
  onUpdate: (
    videoKey: string,
    data: { title: string; description: string },
  ) => void;
}

const VerticalCard: React.FC<CardProps> = ({
  video,
  setRegenSelected,
  handleDownload,
  isDownloading,
  onLike,
  onDelete,
  onShare,
  onUpdate,
}) => {
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isFirstRender = useRef(true);
  const { resolvedTheme } = useTheme();

  const date = new Date(video.createdAt || '');
  const formattedDate = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;

  useEffect(() => {
    if (isFirstRender.current) {
      setIsPageLoaded(true);
      isFirstRender.current = false;
    }
  }, []);

  const handleUpdateClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSave = async (
    videoKey: string,
    data: { title: string; description: string },
  ) => {
    await onUpdate(videoKey, data);
  };

  return (
    <div
      className={`min-w-[325px] w-1/4 m-2 ${
        resolvedTheme === 'dark' ? 'bg-gray-800' : 'bg-white'
      } bg-opacity-90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2`}
    >
      <div className='relative'>
        <div className='flex justify-end p-2'>
          <VideoMenu
            videoUrl={video.videoUrl}
            videoKey={video.videoKey}
            title={video.title || 'Untitled'}
            description={video.description || 'No description'}
            isDownloading={isDownloading}
            onDownload={handleDownload}
            onShare={onShare}
            onDelete={onDelete}
            isPageLoaded={isPageLoaded}
          />
        </div>
        <VideoPlayer videoUrl={video.videoUrl} isPageLoaded={isPageLoaded} />
        <VideoDetails
          title={video.title || 'Untitled'}
          description={video.description || 'No description'}
          date={formattedDate || 'Unknown date'}
          theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
        />
        <VideoActionButtons
          videoKey={video.videoKey}
          handleRegenSelected={setRegenSelected}
          handleUpdateClick={handleUpdateClick}
          handleLikeClick={onLike}
        />
      </div>
      <EditVideoModal
        video={video}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
      />
    </div>
  );
};

export default VerticalCard;
