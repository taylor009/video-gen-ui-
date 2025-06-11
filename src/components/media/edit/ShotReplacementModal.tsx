import React, { useState } from 'react';
// import { ChooseVibeComponent } from '@/components/media/ChooseVibeComponent';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';

interface MediaItem {
  id: string;
  type: string;
  url: string;
  vibe?: string;
}

interface ShotReplacementModalProps {
  availablePhotos: string[];
  availableVideos: string[];
  replaceShotIndex: number;
  setMediaList: React.Dispatch<React.SetStateAction<MediaItem[]>>;
  // setIsReplacingShot?: (value: boolean) => void;
  setReplaceShotIndex: (value: number) => void;
  onReplace: (newUrl: string, type: string) => void;
  selectedStoryId: string;
  setIsModalOpen: (value: boolean) => void;
  onVibeSelected: (vibe: {
    mood: string;
    imageSize: string;
    wantsMusic: boolean;
    endTitles: string;
    endSubtitles: string;
    enableAICropping: boolean;
    storyId: string;
  }) => void;
}

const ShotReplacementModal: React.FC<ShotReplacementModalProps> = ({
  availablePhotos,
  availableVideos,
  replaceShotIndex,
  setReplaceShotIndex,
  setMediaList,
  // setIsReplacingShot,
  // selectedStoryId,
  setIsModalOpen,
  // onVibeSelected,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedVibe] = useState<string>('');
  console.log('this component is rendered');

  // disable no any rule for line below:
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDragEnd = (result: { destination: any; source: any }) => {
    const { destination, source } = result;

    if (!destination || source.index === destination.index) {
      return;
    }

    setMediaList((prevMediaList) => {
      const newMediaList = Array.from(prevMediaList);
      const [removed] = newMediaList.splice(source.index, 1);
      newMediaList.splice(destination.index, 0, removed);
      return newMediaList;
    });
  };

  const handleSelectShot = (newShot: string, type: string) => {
    setMediaList((prevMediaList: MediaItem[]) => {
      const newMediaList = [...prevMediaList];
      newMediaList[replaceShotIndex] = {
        ...newMediaList[replaceShotIndex],
        url: newShot,
        type: type,
        vibe: selectedVibe, // Include the selected vibe
      };
      return newMediaList;
    });
    setReplaceShotIndex(replaceShotIndex);
    // setIsReplacingShot(false);
  };

  // const handleVibeSelected = (vibe: {
  //   mood: string;
  //   imageSize: string;
  //   wantsMusic: boolean;
  //   endTitles: string;
  //   endSubtitles: string;
  //   enableAICropping: boolean;
  //   storyId: string;
  // }) => {
  //   setSelectedVibe(vibe.mood); // Update the selectedVibe state with the selected vibe
  //   onVibeSelected(vibe); // Call the original onVibeSelected function
  // };

  return (
    <div className='fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center'>
      <div className='bg-black p-4 rounded-lg max-w-lg w-full overflow-auto max-h-screen'>
        <h2 className='text-lg font-semibold'>Choose a new shot</h2>
        {/*<ChooseVibeComponent*/}
        {/*  onSubmitVibe={handleVibeSelected}*/}
        {/*  storyId={selectedStoryId}*/}
        {/*/>*/}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId='mediaList' direction='horizontal'>
            {(provided) => (
              <div
                className='flex flex-wrap justify-center'
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                {availablePhotos.concat(availableVideos).map((shot, index) => (
                  <Draggable
                    key={`${shot}-${index}`}
                    draggableId={`${shot}-${index}`}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className='m-2 cursor-pointer'
                        onClick={() =>
                          handleSelectShot(
                            shot,
                            shot.includes('.jpg') ? 'photo' : 'video',
                          )
                        }
                      >
                        {shot.includes('.jpg') ? (
                          <img
                            src={
                              shot.startsWith('gs://')
                                ? shot.replace(
                                    'gs://',
                                    'https://storage.googleapis.com/',
                                  )
                                : shot
                            }
                            alt=''
                            className='h-24 w-40 object-cover rounded-md'
                          />
                        ) : (
                          <video
                            src={
                              shot.startsWith('gs://')
                                ? shot.replace(
                                    'gs://',
                                    'https://storage.googleapis.com/',
                                  )
                                : shot
                            }
                            className='h-24 w-40 object-cover rounded-md'
                          />
                        )}
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
        <button
          onClick={() => setIsModalOpen(false)}
          className='mt-4 px-4 py-2 bg-red-500 text-white rounded'
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ShotReplacementModal;
