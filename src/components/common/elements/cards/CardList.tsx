import React from 'react';
import HorizontalCard from './HorizontalCard';
import VerticalCard from './VerticalCard';
import { Video } from '@/services/videoService';

interface CardListProps {
  videos: Video[];
  onLike: (videoKey: string) => void;
  onDelete: (videoKey: string) => void;
  onShare: (videoKey: string) => void;
  setRegenSelected: (videoKey: string, isSelected: boolean) => void;
  handleDownload: (url: string, filename: string) => void;
  isDownloading: boolean;
  onEdit: (value: string | null) => void;
  onRegenerate: (videoKey: string) => void;
  onUpdate: (videoKey: string, data: object) => void;
}

const CardList: React.FC<CardListProps> = ({
  videos,
  onLike,
  onDelete,
  onShare,
  setRegenSelected,
  handleDownload,
  isDownloading,
  // onEdit,
  // onRegenerate,
  onUpdate,
}) => {
  const renderCards = (videos: Video[], isVertical: boolean) => {
    return videos.map((video) => {
      const CardComponent = isVertical ? VerticalCard : HorizontalCard;
      return (
        <CardComponent
          key={video.videoKey}
          video={video}
          setRegenSelected={setRegenSelected}
          handleDownload={handleDownload}
          isDownloading={isDownloading}
          onLike={onLike}
          onDelete={onDelete}
          onShare={onShare}
          // onEdit={onEdit}
          // onRegenerate={onRegenerate}
          onUpdate={onUpdate}
        />
      );
    });
  };

  return (
    <div>
      {videos.length > 0 && (
        <div className='mb-8'>
          <h2 className='text-2xl font-semibold mb-4 text-center text-white'>
            Your Videos
          </h2>
          <div className='render-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
            {renderCards(videos, false)}
          </div>
        </div>
      )}
    </div>
  );
};

export default CardList;
