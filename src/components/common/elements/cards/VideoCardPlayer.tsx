import React from 'react';
import VideoJS from '@/components/media/video/VideoJS';

interface VideoPlayerProps {
  videoUrl: string;
  isPageLoaded: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  isPageLoaded,
}) => {
  const encodedVideoUrl = encodeURI(videoUrl);

  return (
    <div className='aspect-w-16 aspect-h-9 h-60'>
      {isPageLoaded && (
        <VideoJS
          options={{
            autoplay: false,
            controls: true,
            responsive: true,
            fluid: true,
            height: 100,
            width: '100%',
            disablePictureInPicture: false,
            playbackRate: 1,
            preload: 'metadata',
            fill: true,
            placeholder: encodedVideoUrl,
            preferFullWindow: false,
            sources: [
              {
                src: videoUrl,
                type: 'video/mp4',
              },
            ],
          }}
          onReady={() => {}}
        />
      )}
    </div>
  );
};

export default VideoPlayer;
