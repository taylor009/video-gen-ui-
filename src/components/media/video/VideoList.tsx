import React from 'react';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from 'react-beautiful-dnd';
import VideoItem from './VideoItem';

interface MediaItem {
  id: string;
  type: string;
  url: string;
}

interface VideoListProps {
  mediaList: MediaItem[];
  photoBucket: string;
  reorderShots: (startIndex: number, endIndex: number) => void;
}

const VideoList: React.FC<VideoListProps> = ({
  mediaList,
  photoBucket,
  reorderShots,
}) => {
  const handleDragEnd = (result: DropResult) => {
    const { destination, source } = result;

    // Only proceed if the item is dropped in a droppable area and in a new position
    if (!destination || destination.index === source.index) {
      return;
    }

    // Function to rearrange items
    reorderShots(source.index, destination.index);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId='mediaList' direction='horizontal'>
        {(provided) => (
          <div
            className='flex overflow-auto p-2'
            {...provided.droppableProps}
            ref={provided.innerRef}
          >
            {mediaList.map((item, index) => (
              <Draggable key={item.id} draggableId={item.id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <VideoItem
                      item={item}
                      photoBucket={photoBucket}
                      provided={provided}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default VideoList;
