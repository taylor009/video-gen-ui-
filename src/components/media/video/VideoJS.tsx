import React, { useEffect, useRef, useState } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import { VideoJSPlayer, VideoJSOptions } from '@/interfaces/video';

interface VideoJSProps {
  options: VideoJSOptions;
  onReady: (player: VideoJSPlayer) => void;
}

const MAX_RETRY_ATTEMPTS = 3; // Maximum number of retry attempts

const VideoJS: React.FC<VideoJSProps> = ({ options, onReady }) => {
  const videoRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<VideoJSPlayer | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [retryAttempts, setRetryAttempts] = useState(0);

  const initializePlayer = () => {
    if (typeof window !== 'undefined' && videoRef.current) {
      console.log('Initializing VideoJS component');
      const videoElement = document.createElement('video-js');
      videoElement.classList.add('vjs-big-play-centered');
      videoElement.classList.add('vjs-show-big-play-button-on-pause');
      videoRef.current.appendChild(videoElement);

      const player = (playerRef.current = videojs(videoElement, options, () => {
        videojs.log('Player is ready');
        console.log('Player is ready');
        onReady && onReady(player as VideoJSPlayer);
      }) as VideoJSPlayer);

      console.log('Player created:', player);

      const handleFullscreen = () => {
        if (player.isFullscreen()) {
          player.exitFullscreen();
          console.log('Exiting fullscreen');
        } else {
          player.requestFullscreen();
          console.log('Entering fullscreen');
        }
      };

      if (player.getChild('controlBar')) {
        player
          .getChild('controlBar')
          .removeChild(
            player.getChild('controlBar').getChild('fullscreenToggle'),
          );
      }

      const customFSButton = player
        .getChild('controlBar')
        .addChild('button', { clickHandler: handleFullscreen });
      customFSButton.el().className =
        'vjs-fullscreen-control vjs-control vjs-button';
      customFSButton.el().innerHTML =
        '<span class="vjs-icon-placeholder" aria-hidden="true"></span><span class="vjs-control-text" aria-live="polite">Fullscreen</span>';

      player.on('ended', () => {
        player.currentTime(0);
        player.pause();
        console.log('Video ended');
      });

      player.on('error', () => {
        console.error('VideoJS error:', player.error());
        setRetryAttempts((prev) => prev + 1);
      });
    }
  };

  useEffect(() => {
    if (retryAttempts < MAX_RETRY_ATTEMPTS) {
      initializePlayer();
    } else {
      setLoadError(true);
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    }
  }, [retryAttempts]);

  useEffect(() => {
    return () => {
      if (playerRef.current) {
        console.log('Disposing player');
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, []);

  if (loadError) {
    return (
      <div className='video-placeholder'>
        <p>Error loading video. Please try again later.</p>
      </div>
    );
  }

  return (
    <div data-vjs-player>
      <div ref={videoRef} className='vjs-show-big-play-button-on-pause' />
    </div>
  );
};

export default VideoJS;
