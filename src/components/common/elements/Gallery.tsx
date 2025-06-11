import React from 'react';
import { Video } from '@/services/videoService';
import { CardList } from '@/components';

interface GalleryProps {
  videos: Video[];
  onLike: (videoKey: string) => void;
  onDelete: (videoKey: string) => void;
  onShare: (videoKey: string) => void;
  setRegenSelected: (videoKey: string, isSelected: boolean) => void;
  handleDownload: (url: string, filename: string) => void;
  onDownload: (url: string, name: string) => void;
  isDownloading: boolean;
  onEdit: (value: string | null) => void;
  onRegenerate: (videoKey: string) => void;
  onUpdate: (videoKey: string, data: object) => void;
}

const Gallery: React.FC<GalleryProps> = ({
  videos,
  onLike,
  onDelete,
  onShare,
  setRegenSelected,
  handleDownload,
  // onDownload,
  isDownloading,
  onEdit,
  onRegenerate,
  onUpdate,
}) => {
  return (
    <div className='gallery min-h-screen'>
      <CardList
        videos={videos}
        onLike={onLike}
        onDelete={onDelete}
        onShare={onShare}
        // onDownload={onDownload}
        setRegenSelected={setRegenSelected}
        handleDownload={handleDownload}
        isDownloading={isDownloading}
        onEdit={onEdit}
        onRegenerate={onRegenerate}
        onUpdate={onUpdate}
      />
    </div>
  );
};

export default Gallery;
