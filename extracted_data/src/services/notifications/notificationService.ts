import * as Notifications from "expo-notifications";
import { AppSettings } from "../../state/settingsStore";
import { Game } from "../../data/api/mockData";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function ensureNotificationPermission(): Promise<boolean> {
  const { status } = await Notifications.getPermissionsAsync();
  if (status === "granted") return true;

  const req = await Notifications.requestPermissionsAsync();
  return req.status === "granted";
}

export async function scheduleGameStartNotificationIfEnabled(game: Game, settings: AppSettings) {
  if (!settings.notifications.enabled) return;

  const ok = await ensureNotificationPermission();
  if (!ok) return;

  await Notifications.cancelAllScheduledNotificationsAsync();

  const start = new Date(game.startTimeUTC).getTime();
  const fireAt = start - settings.notifications.beforeGameMinutes * 60_000;

  if (fireAt <= Date.now()) return;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "試合がもうすぐ始まります",
      body: `vs ${game.opponentName}（${game.isHome ? "Home" : "Away"}）`,
    },
    trigger: { date: new Date(fireAt) },
  });
}
