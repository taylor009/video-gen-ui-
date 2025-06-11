import { combineReducers } from 'redux';
import { videoReducer } from '@/redux/videos/videoReducer';
import { trailerReducer } from '@/redux/videos/trailerReducer';

export const rootReducer = combineReducers({
  videos: videoReducer,
  trailers: trailerReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
