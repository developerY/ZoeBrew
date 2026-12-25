const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export type YouTubePlayerCommandFunc =
  | 'playVideo'
  | 'pauseVideo'
  | 'mute'
  | 'unMute'
  | 'setVolume';

export interface YouTubePlayerStateUpdate {
  playerState?: number;
  muted?: boolean;
  volume?: number;
}

/**
 * Extracts and strictly validates an 11-character YouTube video ID from
 * standard YouTube URLs (youtu.be, youtube.com/watch, embed, shorts) or raw IDs.
 */
export function extractYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  let candidate: string | null = null;

  if (host === 'youtu.be') {
    candidate = parsed.pathname.split('/').filter(Boolean)[0] ?? null;
  } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') {
      candidate = parsed.searchParams.get('v');
    } else {
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (segments.length >= 2 && (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live')) {
        candidate = segments[1];
      }
    }
  }

  return candidate && YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
}

/**
 * Builds a YouTube embed URL with native controls and JS API enabled so
 * both in-frame and external Play/Pause/Sound controls work seamlessly.
 */
export function buildYouTubeEmbedUrl(videoIdOrUrl: string, origin?: string): string | null {
  const videoId = extractYouTubeVideoId(videoIdOrUrl);
  if (!videoId) return null;

  const params = new URLSearchParams({
    enablejsapi: '1',
    controls: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });

  if (origin && /^https?:\/\/[^/\s]+$/i.test(origin.trim())) {
    params.set('origin', origin.trim());
  }

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

/**
 * Serializes a YouTube IFrame Player API postMessage command payload.
 */
export function createYouTubeCommand(
  func: YouTubePlayerCommandFunc,
  args: readonly (string | number)[] = [],
): string {
  return JSON.stringify({
    event: 'command',
    func,
    args: [...args],
  });
}

/**
 * Clamps a volume slider level safely to [0, 100].
 */
export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 100;
  return Math.max(0, Math.min(100, Math.round(value)));
}

/**
 * Parses incoming postMessage payloads from YouTube's embed iframe to keep
 * external Play/Pause and Sound buttons synchronized with player state.
 */
export function parseYouTubePlayerMessage(rawData: unknown): YouTubePlayerStateUpdate | null {
  let payload: unknown = rawData;
  if (typeof rawData === 'string') {
    if (!rawData.startsWith('{')) return null;
    try {
      payload = JSON.parse(rawData);
    } catch {
      return null;
    }
  }

  if (!payload || typeof payload !== 'object') return null;
  const record = payload as Record<string, unknown>;

  if (record['event'] === 'infoDelivery' && record['info'] && typeof record['info'] === 'object') {
    const info = record['info'] as Record<string, unknown>;
    const update: YouTubePlayerStateUpdate = {};
    if (typeof info['playerState'] === 'number') {
      update.playerState = info['playerState'];
    }
    if (typeof info['muted'] === 'boolean') {
      update.muted = info['muted'];
    }
    if (typeof info['volume'] === 'number') {
      update.volume = clampVolume(info['volume']);
    }
    return Object.keys(update).length > 0 ? update : null;
  }

  if (record['event'] === 'onStateChange' && typeof record['info'] === 'number') {
    return {playerState: record['info']};
  }

  return null;
}
