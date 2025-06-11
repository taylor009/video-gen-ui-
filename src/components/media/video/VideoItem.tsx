import React from 'react';
import { DraggableProvided } from 'react-beautiful-dnd';

interface MediaItem {
  id: string;
  type: string; // 'photo' or 'video'
  url: string;
}

interface VideoItemProps {
  provided: DraggableProvided;
  item: MediaItem;
  photoBucket: string;
}

const VideoItem: React.FC<VideoItemProps> = ({
  provided,
  item,
  photoBucket,
}) => {
  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      className='bg-white rounded-lg shadow hover:shadow-lg transition duration-300 ease-in-out overflow-hidden aspect-w-1 aspect-h-1'
      style={{ width: '150px', height: '150px' }}
    >
      {item.type === 'photo' ? (
        <img
          src={
            item.url && item.url.startsWith(`gs://${photoBucket}`)
              ? item.url.replace(
                  `gs://${photoBucket}`,
                  `https://storage.googleapis.com/${photoBucket}`,
                )
              : item.url.startsWith(
                    `https://storage.googleapis.com/${photoBucket}`,
                  )
                ? item.url
                : `https://storage.googleapis.com/${photoBucket}/${item.url}`
          }
          alt=''
          className='object-cover w-full h-full'
        />
      ) : (
        <video
          src={
            item.url && item.url.startsWith(`gs://${photoBucket}`)
              ? item.url.replace(
                  `gs://${photoBucket}`,
                  `https://storage.googleapis.com/${photoBucket}`,
                )
              : item.url.startsWith(
                    `https://storage.googleapis.com/${photoBucket}`,
                  )
                ? item.url
                : `https://storage.googleapis.com/${photoBucket}/${item.url}`
          }
          loop
          muted
          className='object-cover w-full h-full'
        />
      )}
    </div>
  );
};

export default VideoItem;
