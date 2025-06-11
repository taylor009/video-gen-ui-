// src/features/videos/sagas/handleMakeTrailerSaga.ts
import { takeLatest } from 'redux-saga/effects';
import { makeTrailerSuccess, makeTrailerFailure } from '../actions';
import * as apiService from '../../../services/apiService';
import { VideoActionTypes, Trailer } from 'src/redux/types';

async function makeTrailer(action: {
  payload: { payload: Trailer; sessionToken: string };
}) {
  try {
    const { payload, sessionToken } = action.payload;
    const response = await apiService.createTrailer(payload, sessionToken);
    return makeTrailerSuccess(response.data);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return makeTrailerFailure(error.toString());
  }
}

export function* watchMakeTrailer() {
  // @ts-expect-error Ignore the error for now
  yield takeLatest(`${VideoActionTypes.MAKE_TRAILER_START}`, makeTrailer);
}
