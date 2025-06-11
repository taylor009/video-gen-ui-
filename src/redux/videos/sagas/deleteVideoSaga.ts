// src/features/videos/sagas/deleteVideoSaga.ts
import { call, put, takeLatest } from 'redux-saga/effects';
import { deleteVideoSuccess, deleteVideoFailure } from '../actions';
import * as apiService from '../../../services/apiService';
import {
  VideoActionTypes,
  DeleteVideoStartAction,
} from '@/redux/types/videoActionTypes';

function* deleteVideo(action: DeleteVideoStartAction) {
  try {
    const { renderId, sessionToken } = action.payload;
    yield call(
      apiService.deleteVideo,
      renderId as number,
      sessionToken as string,
    );
    yield put(deleteVideoSuccess(renderId));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    const { renderId } = action.payload;
    yield put(deleteVideoFailure(renderId, error.toString()));
  }
}

export function* watchDeleteVideo() {
  yield takeLatest(VideoActionTypes.DELETE_VIDEO_START, deleteVideo);
}
