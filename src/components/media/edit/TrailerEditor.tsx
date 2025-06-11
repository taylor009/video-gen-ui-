import React, { useState, useEffect } from 'react';
import ShotReplacementModal from './ShotReplacementModal';
import { fetchVideos } from '@/services/apiService';
import { Render, VibeOptions } from '@/redux/types';
import VideoList from '@/components/media/video/VideoList.tsx';
// import { useTrailerCreation } from '@/context/TrailerCreationContext';
// import { TrailerActionTypes } from '@/redux/videos/trailerReducer';
// import { useUser } from '@auth0/nextjs-auth0/client';
// import { useRouter } from 'next/router';

interface MediaItem {
  id: string;
  type: string;
  url: string;
  vibe?: string;
}

interface TrailerEditorProps {
  photoBucket: string;
  selectedStoryId: string;
  sessionToken: string;
}

const TrailerEditor = ({
  photoBucket,
  selectedStoryId,
  sessionToken,
}: TrailerEditorProps) => {
  const [selectedRenderMediaList, setSelectedRenderMediaList] = useState<
    MediaItem[]
  >([]);
  // const { dispatch: trailerDispatch } = useTrailerCreation();
  // const router = useRouter();
  const [availablePhotos, setAvailablePhotos] = useState<string[]>([]);
  const [replaceShotIndex, setReplaceShotIndex] = useState(-1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const { user } = useUser();
  const [source, setSource] = useState<string | null>(null);
  const [vibeSettings, setVibeSettings] = useState<VibeOptions>({
    mood: '',
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    imageSize: '',
    wantsMusic: false,
    endTitles: '',
    endSubtitles: '',
    enableAICropping: false,
  });

  // const convertGsUrlToHttps = (url: string, bucket: string) => {
  //   if (!url) return ''; // Handle empty or null URL
  //   if (url.startsWith(`gs://${bucket}`)) {
  //     return url.replace(
  //       `gs://${bucket}`,
  //       `https://storage.googleapis.com/${bucket}`,
  //     );
  //   }
  //   return url; // Return the URL unchanged if it doesn't start with `gs://`
  // };

  useEffect(() => {
    const fetchInitialData = async () => {
      console.log('fetchInitialData started');
      const response = await fetchVideos(sessionToken);
      console.log('fetchVideos response:', response);
      if (response && response.data) {
        let filteredVideos = [];
        let source = '';
        if (Array.isArray(response.data.results)) {
          // Filter videos to only include those that match the selectedStoryId
          filteredVideos = response.data.results.filter(
            (video: Render) => video.story_id === selectedStoryId,
          );
          // Extract the source from the filtered videos
          source = filteredVideos[0]?.source;
        }
        console.log('filteredVideos:', filteredVideos);

        // Get the photos from the media property of the filtered videos
        const availablePhotos = filteredVideos.flatMap(
          (video: Render) => video.media,
        );
        console.log('availablePhotos:', availablePhotos);

        const mediaItems = availablePhotos.map(
          (photoUrl: string, index: number) => ({
            id: `${selectedStoryId}-photo-${index}`,
            url: photoUrl,
            type: 'photo',
          }),
        );
        console.log('mediaItems:', mediaItems);

        setSelectedRenderMediaList(mediaItems);
        setAvailablePhotos(availablePhotos);
        setSource(source);
      }
    };

    if (selectedStoryId) {
      fetchInitialData();
      console.log('source', source);
    }
  }, [selectedStoryId, sessionToken, photoBucket]);

  const handleCreateOrUpdateTrailer = async () => {
    // console.log('source', source);
    // if (
    //   !selectedStoryId ||
    //   !source ||
    //   !['yelpBusiness', 'realEstate', 'zillow', 'yelp'].includes(source)
    // ) {
    //   console.log('Required data is not valid or not yet loaded:', {
    //     selectedStoryId,
    //     source,
    //   });
    //   return;
    // }
    //
    // trailerDispatch({
    //   type: TrailerActionTypes.SET_IS_RENDERING,
    //   payload: true,
    // });
    //
    // const formData = new FormData();
    // // Populate form data with all required values
    // formData.append('customer_id', user?.sub || '');
    // formData.append('story_id', selectedStoryId);
    // formData.append('end_titles', vibeSettings.endTitles);
    // formData.append('end_subtitles', vibeSettings.endSubtitles);
    // formData.append(
    //   'enable_ai_cropping',
    //   String(vibeSettings.enableAICropping),
    // );
    // formData.append('mood', vibeSettings.mood);
    // formData.append('image_size', vibeSettings.imageSize);
    // formData.append('wants_music', String(vibeSettings.wantsMusic));
    // formData.append('source', source);
    //
    // // Convert media URLs and append to formData
    // selectedRenderMediaList.forEach((media) => {
    //   const gsUrl = media.url;
    //   formData.append('media', gsUrl);
    // });
    //
    // try {
    //   const response = await createEditedTrailer(formData, sessionToken);
    //   console.log('Trailer creation/update response:', response);
    //   trailerDispatch({
    //     type: TrailerActionTypes.SET_LOADING_TEXT,
    //     payload: 'Your video will be ready soon.',
    //   });
    //   router.replace('/gallery');
    // } catch (error) {
    //   console.error('Error creating/updating trailer:', error);
    //   trailerDispatch({
    //     type: TrailerActionTypes.SET_IS_RENDERING,
    //     payload: false,
    //   });
    // }
  };

  const handleVibeSelection = (vibe: VibeOptions) => {
    console.log('Vibe selected:', vibe);

    setVibeSettings(vibe);
    setIsModalOpen(false);
  };

  useEffect(() => {
    // Define a function to check all required conditions
    const canCreateOrUpdateTrailer = () => {
      return (
        source &&
        ['yelpBusiness', 'realEstate', 'zillow', 'yelp'].includes(source) &&
        selectedRenderMediaList.length > 0
      );
    };

    if (canCreateOrUpdateTrailer()) {
      handleCreateOrUpdateTrailer();
    }
  }, [source, selectedRenderMediaList, vibeSettings]); // Include other dependencies as necessary

  const handleReplaceShot = (newUrl: string, type: string) => {
    if (replaceShotIndex !== -1) {
      const updatedMediaList = [...selectedRenderMediaList];
      updatedMediaList[replaceShotIndex] = {
        ...updatedMediaList[replaceShotIndex],
        url: newUrl,
        type,
      };
      setSelectedRenderMediaList(updatedMediaList);
      setReplaceShotIndex(-1); // Resetting index after replacement
    }
  };

  const reorderShots = (startIndex: number, endIndex: number) => {
    if (
      startIndex < 0 ||
      endIndex < 0 ||
      startIndex >= selectedRenderMediaList.length ||
      endIndex >= selectedRenderMediaList.length
    ) {
      console.error('Index out of bounds'); // Or handle this scenario appropriately
      return;
    }
    setSelectedRenderMediaList((prevMediaList) => {
      const result = Array.from(prevMediaList);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  };

  useEffect(() => {
    // Your logic here
    console.log('selectedRenderMediaList has changed', selectedRenderMediaList);
  }, [selectedRenderMediaList]);

  return (
    <div className='flex'>
      <VideoList
        mediaList={selectedRenderMediaList}
        photoBucket={photoBucket}
        reorderShots={reorderShots}
      />
      <div className='fixed bottom-0 left-0 w-full flex justify-center pb-4'>
        <button
          className='bg-white text-black border border-gray-300 rounded-md px-4 py-2 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 transition duration-150 ease-in-out'
          onClick={() => setIsModalOpen(true)}
        >
          Edit Video
        </button>
      </div>
      {selectedStoryId && isModalOpen && (
        <ShotReplacementModal
          availablePhotos={availablePhotos}
          availableVideos={['']}
          replaceShotIndex={replaceShotIndex}
          setMediaList={setSelectedRenderMediaList}
          // setIsReplacingShot={setIsReplacingShot}
          setReplaceShotIndex={setReplaceShotIndex}
          onReplace={handleReplaceShot}
          selectedStoryId={selectedStoryId}
          setIsModalOpen={(isOpen) => {
            setIsModalOpen(isOpen);
          }}
          onVibeSelected={handleVibeSelection}
        />
      )}
    </div>
  );
};

export default TrailerEditor;
