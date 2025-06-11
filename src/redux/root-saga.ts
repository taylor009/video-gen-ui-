import { all, call } from 'redux-saga/effects';
import { videoSagas } from './videos/sagas';

export default function* rootSaga() {
  yield all([call(videoSagas)]);
}
