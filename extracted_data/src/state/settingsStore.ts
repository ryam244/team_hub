import { create } from "zustand";
import { kv } from "../data/storage/kv";
import * as Localization from "expo-localization";

export type AppSettings = {
  notifications: {
    enabled: boolean;
    beforeGameMinutes: number;
    notifyGameEnd: boolean;
  };
  region: {
    timezone: string;
    locale: string;
  };
};

type SettingsState = {
  settings: AppSettings;
  setNotificationsEnabled: (enabled: boolean) => Promise<void>;
  hydrate: () => Promise<void>;
};

const KEY = "appSettings";

const defaultSettings: AppSettings = {
  notifications: {
    enabled: false,
    beforeGameMinutes: 30,
    notifyGameEnd: true,
  },
  region: {
    timezone: Localization.getCalendars()[0]?.timeZone ?? "Asia/Tokyo",
    locale: Localization.getLocales()[0]?.languageTag ?? "ja-JP",
  },
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: defaultSettings,

  setNotificationsEnabled: async (enabled) => {
    const next: AppSettings = {
      ...get().settings,
      notifications: { ...get().settings.notifications, enabled },
    };
    set({ settings: next });
    await kv.set(KEY, JSON.stringify(next));
  },

  hydrate: async () => {
    const raw = await kv.get(KEY);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as AppSettings;
      set({ settings: parsed });
    } catch {
      // ignore
    }
  },
}));
