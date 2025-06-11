// src/components/media/VideoListComponent.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVideosStart, deleteVideoStart } from '@/redux/videos/actions';
import { selectVideoData } from '@/redux/videos/videoSelectors';
import { getAccessToken } from '@auth0/nextjs-auth0';
import { Render } from 'src/redux/types';
import { Loading } from '@/components';

const VideoListComponent = () => {
  const dispatch = useDispatch();
  const sessionToken = getAccessToken();
  const { videos, loading, error } = useSelector(selectVideoData);

  useEffect(() => {
    try {
      if (sessionToken) {
        dispatch(fetchVideosStart(sessionToken as unknown as string));
      } else {
        throw new Error('Session token is not available');
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
    }
  }, [dispatch]);

  const handleDelete = (videoId: number) => {
    try {
      if (sessionToken) {
        dispatch(deleteVideoStart(videoId, sessionToken as unknown as string));
      } else {
        throw new Error('Session token is not available');
      }
    } catch (error) {
      console.error('Error deleting video:', error);
    }
  };

  if (loading)
    return (
      <div>
        <Loading />
      </div>
    );

  if (error) return <div>Error: {error}</div>;

  return (
    <div className='video-list'>
      {videos.map((video: Render) => (
        <div key={video.id} className='video-card'>
          <img
            src={video.media ? video.media[0] : ''}
            alt={video.title || ''}
          />
          <h2>{video.title}</h2>
          <button onClick={() => handleDelete(video.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default VideoListComponent;
