import React from 'react';
import { useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { RootState } from '@/redux/root-reducer.ts';

// Define input selectors
const selectVideosState = (state: RootState) => state.videos;

// Define a memoized selector
const selectVideoDetails = createSelector(
  [selectVideosState],
  (videosState) => ({
    videos: videosState.videos,
    loading: videosState.loading,
    error: videosState.error,
  }),
);

const UploadStatusComponent = () => {
  const { loading: isUploading, error: uploadError } =
    useSelector(selectVideoDetails);
  const uploadComplete = !isUploading && !uploadError; // assuming upload is complete when not loading and no error

  if (isUploading) return <p>Uploading...</p>;
  if (uploadError) return <p>Error: {uploadError}</p>;
  if (uploadComplete) return <p>Upload complete!</p>;

  return null;
};

export default UploadStatusComponent;
