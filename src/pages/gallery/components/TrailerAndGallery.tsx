import React from 'react';
import { Video } from '@/services/videoService';
import TrailerEditor from '@/components/media/edit/TrailerEditor';
import { Gallery } from '@/components';

interface VideoActions {
  handleLike: (videoKey: string) => void;
  handleDelete: (videoKey: string) => void;
  handleRegenerate: (videoKey: string) => void;
  handleDownload: (url: string, filename: string) => void;
  handleShare: (videoKey: string) => void;
  setRegenSelected: (videoKey: string, isSelected: boolean) => void;
  setSelectedStoryId: (storyId: string) => void;
  handleUpdate: (
    videoKey: string,
    data: { title: string; description: string },
  ) => void;
}

interface TrailerAndGalleryProps {
  selectedVideos: Video[];
  actions?: Partial<VideoActions>; // Make actions optional
  sessionToken: string;
  storyId: string;
  photoBucket: string;
}

const defaultActions: VideoActions = {
  handleLike: () => {},
  handleDelete: () => {},
  handleRegenerate: () => {},
  handleDownload: () => {},
  handleShare: () => {},
  setRegenSelected: () => {},
  setSelectedStoryId: () => {},
  handleUpdate: () => {},
};

const TrailerAndGallery: React.FC<TrailerAndGalleryProps> = ({
  selectedVideos,
  actions = defaultActions, // Use defaultActions if actions prop is not provided
  sessionToken,
  storyId,
  photoBucket,
}) => {
  // Mock onEdit function to match the expected type
  const handleEdit = (value: string | null) => {
    if (value) {
      actions!.setSelectedStoryId!(value);
    }
  };

  // Wrapper function to match the expected type for onUpdate
  const handleUpdateWrapper = (videoKey: string, data: object) => {
    const { title, description } = data as {
      title: string;
      description: string;
    };
    actions!.handleUpdate!(videoKey, { title, description });
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-900'>
      <div className='w-full max-w-4xl mx-auto'>
        <div className='bg-black shadow-lg rounded-lg p-6 mb-4'>
          <h2 className='text-4xl font-semibold mb-2 text-center'>
            Trailer Editor
          </h2>
          <TrailerEditor
            photoBucket={photoBucket}
            sessionToken={sessionToken}
            selectedStoryId={storyId}
          />
        </div>
        <div className='bg-black shadow-lg rounded-lg p-6 overflow-auto'>
          <h2 className='text-4xl font-semibold mb-2 text-center'>
            Video Gallery
          </h2>
          <Gallery
            videos={selectedVideos || []}
            onLike={actions!.handleLike!}
            onDelete={actions!.handleDelete!}
            onRegenerate={actions!.handleRegenerate!}
            onDownload={actions!.handleDownload!}
            onShare={actions!.handleShare!}
            setRegenSelected={actions!.setRegenSelected!}
            handleDownload={actions!.handleDownload!}
            isDownloading={false}
            onEdit={handleEdit}
            onUpdate={handleUpdateWrapper}
          />
        </div>
      </div>
    </div>
  );
};

export default TrailerAndGallery;
