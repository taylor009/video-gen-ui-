import { all, call } from 'redux-saga/effects';
import { watchFetchVideos } from './fetchVideosSaga';
import { watchDeleteVideo } from './deleteVideoSaga';
import { watchMakeTrailer } from './handleMakeTrailerSaga';
export function* videoSagas() {
  yield all([
    call(watchFetchVideos),
    call(watchDeleteVideo),
    call(watchMakeTrailer),
  ]);
}
