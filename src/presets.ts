import type { HomeAssistant } from "./types";

export interface ButtonDef {
  icon: string;
  name: string;
  /** Key for remote.send_command. */
  command?: string;
  /** Custom action, used instead of `command`. */
  action?: (ctx: ActionContext) => Promise<unknown>;
}

export interface ActionContext {
  hass: HomeAssistant;
  mediaPlayer: string;
  remote?: string;
}

export interface AppDef {
  name: string;
  activity: string;
  color: string;
  /** Label color, for brands with a light background. Defaults to white. */
  text_color?: string;
  icon?: string;
  /** Short text shown in the tile when there's no logo. */
  badge?: string;
}

/**
 * Built-in buttons. Commands are Android TV key codes understood by the
 * Android TV Remote integration's remote.send_command.
 */
export const BUTTONS: Record<string, ButtonDef> = {
  power: {
    icon: "mdi:power",
    name: "Power",
    action: ({ hass, mediaPlayer }) => hass.callService("media_player", "toggle", { entity_id: mediaPlayer }),
  },
  source: { icon: "mdi:import", name: "Input", command: "TV_INPUT" },
  home: { icon: "mdi:home-outline", name: "Home", command: "HOME" },
  back: { icon: "mdi:arrow-left", name: "Back", command: "BACK" },
  menu: { icon: "mdi:menu", name: "Menu", command: "MENU" },
  settings: { icon: "mdi:cog-outline", name: "Settings", command: "SETTINGS" },
  info: { icon: "mdi:information-outline", name: "Info", command: "INFO" },
  guide: { icon: "mdi:television-guide", name: "Guide", command: "GUIDE" },
  search: { icon: "mdi:magnify", name: "Search", command: "SEARCH" },
  assistant: { icon: "mdi:microphone", name: "Assistant", command: "ASSIST" },
  captions: { icon: "mdi:closed-caption", name: "Captions", command: "CAPTIONS" },

  up: { icon: "mdi:chevron-up", name: "Up", command: "DPAD_UP" },
  down: { icon: "mdi:chevron-down", name: "Down", command: "DPAD_DOWN" },
  left: { icon: "mdi:chevron-left", name: "Left", command: "DPAD_LEFT" },
  right: { icon: "mdi:chevron-right", name: "Right", command: "DPAD_RIGHT" },
  ok: { icon: "mdi:circle-outline", name: "OK", command: "DPAD_CENTER" },

  volume_up: { icon: "mdi:volume-plus", name: "Volume up", command: "VOLUME_UP" },
  volume_down: { icon: "mdi:volume-minus", name: "Volume down", command: "VOLUME_DOWN" },
  mute: { icon: "mdi:volume-mute", name: "Mute", command: "MUTE" },
  channel_up: { icon: "mdi:arrow-up-bold", name: "Channel up", command: "CHANNEL_UP" },
  channel_down: { icon: "mdi:arrow-down-bold", name: "Channel down", command: "CHANNEL_DOWN" },

  play_pause: { icon: "mdi:play-pause", name: "Play/Pause", command: "MEDIA_PLAY_PAUSE" },
  play: { icon: "mdi:play", name: "Play", command: "MEDIA_PLAY" },
  pause: { icon: "mdi:pause", name: "Pause", command: "MEDIA_PAUSE" },
  stop: { icon: "mdi:stop", name: "Stop", command: "MEDIA_STOP" },
  rewind: { icon: "mdi:rewind", name: "Rewind", command: "MEDIA_REWIND" },
  fast_forward: { icon: "mdi:fast-forward", name: "Fast forward", command: "MEDIA_FAST_FORWARD" },
  previous: { icon: "mdi:skip-previous", name: "Previous", command: "MEDIA_PREVIOUS" },
  next: { icon: "mdi:skip-next", name: "Next", command: "MEDIA_NEXT" },
};

/**
 * Built-in apps, launched with remote.turn_on(activity=...) using a deep link.
 * Launching by package name goes through the Play Store (market://launch),
 * which many TVs now ignore silently. An app's own scheme (plex://,
 * vnd.youtube://) opens only that app; https links work everywhere but some
 * TVs ask whether to open them in the app or a browser.
 */
export const APPS: Record<string, AppDef> = {
  netflix: { name: "Parky", activity: " com.parky.app.http", color: "#e50914" },
  youtube: { name: "SABC+", activity: "tv.sabcplus.vod", color: "#ff0000" },
  youtube_music: { name: "VLC", activity: "org.videolan.vlc", color: "#ff0000" },
  prime_video: { name: "DOWNLOADER", activity: "com.esaba.downloader", color: "#00a8e1", badge: "prime" },
  disney_plus: { name: "YOUCINE", activity: "com.world.youcinetv", color: "#113ccf", badge: "D+" },
  hulu: { name: "AK47", activity: "app.aksports.live", color: "#1ce783", text_color: "#0b0c0f", badge: "hulu" },
  max: { name: "SPORTZFY", activity: "com.blaze.sportzfy", color: "#000000" },
  apple_tv: { name: "Apple TV", activity: "https://tv.apple.com", color: "#000000" },
  paramount_plus: { name: "Paramount+", activity: "https://www.paramountplus.com", color: "#0064ff" },
  peacock: { name: "Peacock", activity: "https://www.peacocktv.com", color: "#000000", badge: "P" },
  plex: { name: "Plex", activity: "plex://", color: "#e5a00d" },
  spotify: { name: "Spotify", activity: "spotify://", color: "#1db954" },
  twitch: { name: "Twitch", activity: "twitch://home", color: "#9146ff" },
  crunchyroll: { name: "Crunchyroll", activity: "https://www.crunchyroll.com", color: "#f47521" },
  google_tv: { name: "Google TV", activity: "com.google.android.videos", color: "#4285f4" },
};

export const DEFAULT_APPS = ["Parky", "SABC+", "AK47", "DOWNLOADER", "VLC", "YOUCINE", "SPORTZFY"];
export const MEDIA_BUTTONS = ["rewind", "play_pause", "fast_forward"];
