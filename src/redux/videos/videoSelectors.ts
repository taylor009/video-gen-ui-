// src/redux/selectors/videoSelectors.ts
import { createSelector } from 'reselect';
import { RootState } from '@/redux/root-reducer';

const selectVideoState = (state: RootState) => state.videos;

export const selectVideoData = createSelector(
  [selectVideoState],
  (video) => video ?? { videos: [], loading: false, error: null },
);
