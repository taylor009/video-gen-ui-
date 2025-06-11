export interface Source {
  src: string;
  type: string;
}

export interface VideoJSOptions {
  autoplay: boolean;
  controls: boolean;
  responsive: boolean;
  fluid: boolean;
  height: number;
  width: string;
  disablePictureInPicture: boolean;
  playbackRate: number;
  preload: string;
  fill: boolean;
  placeholder: string;
  preferFullWindow: boolean;
  sources: Source[];
}

export interface VideoJSPlayer {
  autoplay: (value?: boolean) => void;
  src: (source?: Source | Source[]) => void;
  isFullscreen: () => boolean;
  exitFullscreen: () => void;
  requestFullscreen: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getChild: (name: string) => any;
  on: (event: string, handler: () => void) => void;
  isDisposed: () => boolean;
  dispose: () => void;
  currentTime: (time?: number) => void;
  pause: () => void;
  error: () => MediaError | null;
}

export interface Render {
  id: string;
  story_id: string;
  title: string;
  description: string;
  url: string;
  shareUrl: string;
  thumbnail: string;
  created_at: string;
  resolution: string;
}
