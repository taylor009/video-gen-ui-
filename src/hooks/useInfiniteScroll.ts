import { useEffect, useRef } from 'react';
import { getVideos, Video } from '@/services/videoService';

interface InfiniteScrollProps {
  sessionToken: string;
  hasMore: boolean;
  loading: boolean;
  nextPage: number;
  setLoading: (loading: boolean) => void;
  setVideos: (videos: Video[]) => void;
  appendVideos: (newVideos: Video[]) => void;
}

const useInfiniteScroll = ({
  sessionToken,
  hasMore,
  loading,
  nextPage,
  setLoading,
  appendVideos,
}: InfiniteScrollProps) => {
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!hasMore || loading) return;

    const handleObserver = async (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && hasMore && !loading && sessionToken) {
        setLoading(true);
        try {
          const newVideos = await getVideos();
          appendVideos(newVideos);
        } catch (error) {
          console.error('Error fetching videos:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 1.0,
    };

    observer.current = new IntersectionObserver(handleObserver, options);

    const element = document.getElementById('load-more-trigger');
    if (element) {
      observer.current.observe(element);
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [sessionToken, hasMore, loading, nextPage, setLoading, appendVideos]);

  return null;
};

export default useInfiniteScroll;
