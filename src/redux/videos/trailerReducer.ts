// Type: Reducer
export interface TrailerCreationState {
  step: number;
  storyId: string;
  isRendering: boolean;
  loadingText: string;
  showRedirectPrompt: boolean;
  data: {
    address: string;
    agency: string;
    businessInfo: { name: string; id: string };
    url: string;
    vibeOptions: {
      mood: string;
      imageSize: string;
      wantsMusic: boolean;
      endTitles: string;
      endSubtitles: string;
      enableAICropping: boolean;
    };
    source: string;
  };
}

// Define action types specific to trailer creation process
export enum TrailerActionTypes {
  SET_STEP = 'SET_STEP',
  SET_STORY_ID = 'SET_STORY_ID',
  SET_IS_RENDERING = 'SET_IS_RENDERING',
  SET_LOADING_TEXT = 'SET_LOADING_TEXT',
  SET_SHOW_REDIRECT_PROMPT = 'SET_SHOW_REDIRECT_PROMPT',
  SET_DATA = 'SET_DATA',
}

// Define action interfaces
export interface SetStepAction {
  type: TrailerActionTypes.SET_STEP;
  payload: number;
}

export interface SetStoryIdAction {
  type: TrailerActionTypes.SET_STORY_ID;
  payload: string;
}

export interface SetIsRenderingAction {
  type: TrailerActionTypes.SET_IS_RENDERING;
  payload: boolean;
}

export interface SetLoadingTextAction {
  type: TrailerActionTypes.SET_LOADING_TEXT;
  payload: string;
}

export interface SetShowRedirectPromptAction {
  type: TrailerActionTypes.SET_SHOW_REDIRECT_PROMPT;
  payload: boolean;
}

export interface SetDataAction {
  type: TrailerActionTypes.SET_DATA;
  payload: Partial<TrailerCreationState['data']>;
}

export type TrailerAction =
  | SetStepAction
  | SetStoryIdAction
  | SetIsRenderingAction
  | SetLoadingTextAction
  | SetShowRedirectPromptAction
  | SetDataAction;

export const initialTrailerState: TrailerCreationState = {
  step: 0,
  storyId: '',
  isRendering: false,
  loadingText: '',
  showRedirectPrompt: false,
  data: {
    address: '',
    agency: '',
    businessInfo: { name: '', id: '' },
    url: '',
    vibeOptions: {
      mood: '',
      imageSize: '',
      wantsMusic: true,
      endTitles: '',
      endSubtitles: '',
      enableAICropping: true,
    },
    source: '',
  },
};

export function trailerReducer(
  state: TrailerCreationState = initialTrailerState,
  action: TrailerAction,
): TrailerCreationState {
  switch (action.type) {
    case TrailerActionTypes.SET_STEP:
      return { ...state, step: action.payload };
    case TrailerActionTypes.SET_STORY_ID:
      return { ...state, storyId: action.payload };
    case TrailerActionTypes.SET_IS_RENDERING:
      return { ...state, isRendering: action.payload as boolean };
    case TrailerActionTypes.SET_LOADING_TEXT:
      return { ...state, loadingText: action.payload as string };
    case TrailerActionTypes.SET_SHOW_REDIRECT_PROMPT:
      return { ...state, showRedirectPrompt: action.payload as boolean };
    case TrailerActionTypes.SET_DATA:
      return { ...state, data: { ...state.data, ...action.payload } };
    default:
      return state;
  }
}
