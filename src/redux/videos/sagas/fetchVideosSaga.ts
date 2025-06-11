// fetchVideosSaga.ts
import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchVideosSuccess, fetchVideosFailure } from '../actions';
import * as apiService from '../../../services/apiService';
import {
  VideoActionTypes,
  FetchVideosStartAction,
} from '@/redux/types/videoActionTypes';
import { Render } from '../../types';

interface ApiResponse {
  data: {
    results: Render[];
    total: number;
    page: number;
    size: number;
  };
}

function* fetchVideos(action: FetchVideosStartAction): Generator {
  try {
    const sessionToken = action.payload.sessionToken;
    const response = (yield call(
      apiService.fetchVideos,
      sessionToken,
    )) as ApiResponse;

    console.log(response);

    if (response.data.results) {
      yield put(
        fetchVideosSuccess({
          videos: response.data.results.map((result) => ({
            id: result.id,
            customer_id: result.customer_id,
            created_at: result.created_at,
            story_id: result.story_id,
            story_id_title: result.story_id_title,
            description: result.description,
            template: result.template,
            template_title: result.template_title,
            url: result.url,
            share_url: result.share_url,
            viewed: result.viewed,
            state: result.state,
            source: result.source,
            share_code: result.share_code,
            sub_source: result.sub_source,
            title: result.title,
            liked: result.liked,
            media: result.media,
            resolution: result.resolution,
            audio: result.audio,
            version: result.version,
            display_name: result.display_name,
            preview_url: result.preview_url,
          })),
          total: response.data.total,
          page: response.data.page,
          size: response.data.size,
          hasMore:
            response.data.total > response.data.page * response.data.size,
        }),
      );
    } else {
      throw new Error("API response doesn't include 'results' property");
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    yield put(fetchVideosFailure(error.toString()));
  }
}

export function* watchFetchVideos() {
  yield takeLatest(VideoActionTypes.FETCH_VIDEOS_START, fetchVideos);
}
