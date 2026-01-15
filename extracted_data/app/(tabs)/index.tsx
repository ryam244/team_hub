import { useEffect, useMemo } from "react";
import { View, Text, Pressable, ScrollView, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";

import { useTeamStore } from "../../src/state/teamStore";
import { useSettingsStore } from "../../src/state/settingsStore";
import { getHomeSummary } from "../../src/data/api/sportsApi";
import { formatLocalTime } from "../../src/utils/date";
import { scheduleGameStartNotificationIfEnabled } from "../../src/services/notifications/notificationService";

export default function HomeScreen() {
  const selectedTeamId = useTeamStore((s) => s.selectedTeamId);
  const hydrateTeam = useTeamStore((s) => s.hydrate);

  const settings = useSettingsStore((s) => s.settings);
  const hydrateSettings = useSettingsStore((s) => s.hydrate);

  // 初回起動で復元
  useEffect(() => {
    hydrateSettings();
    hydrateTeam();
  }, [hydrateSettings, hydrateTeam]);

  // チーム未選択なら Onboardingへ
  useEffect(() => {
    if (selectedTeamId === null) return; // hydrate前
    if (!selectedTeamId) router.replace("/onboarding/team-select");
  }, [selectedTeamId]);

  const queryKey = useMemo(() => ["homeSummary", selectedTeamId], [selectedTeamId]);

  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey,
    enabled: !!selectedTeamId,
    queryFn: async () => {
      if (!selectedTeamId) return null;
      const summary = await getHomeSummary(selectedTeamId);

      // 通知（開始前）をスケジュール
      if (summary?.todayGame && settings.notifications.enabled) {
        await scheduleGameStartNotificationIfEnabled(summary.todayGame, settings);
      }

      return summary;
    },
  });

  if (selectedTeamId === null) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  if (!selectedTeamId) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 16 }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 10 }}>チーム選択へ移動中...</Text>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 10 }}>Loading home summary...</Text>
      </View>
    );
  }

  if (!data) {
    return (
      <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
        <Text>データが取得できませんでした。</Text>
        <Pressable
          style={{ marginTop: 12, padding: 12, backgroundColor: "#111", borderRadius: 10 }}
          onPress={() => refetch()}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>再取得</Text>
        </Pressable>
      </View>
    );
  }

  const todayGame = data.todayGame;

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 14 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ fontSize: 22, fontWeight: "700" }}>今日のまとめ</Text>
        <Pressable onPress={() => refetch()}>
          <Text style={{ fontSize: 14 }}>{isFetching ? "更新中..." : "更新"}</Text>
        </Pressable>
      </View>

      {/* 今日の試合 */}
      <View style={{ padding: 14, borderWidth: 1, borderRadius: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 8 }}>今日の試合</Text>

        {!todayGame ? (
          <Text>今日は試合なし。次の試合をお楽しみに。</Text>
        ) : (
          <Pressable onPress={() => router.push(`/game/${todayGame.id}`)} style={{ gap: 6 }}>
            <Text style={{ fontSize: 15 }}>
              vs {todayGame.opponentName}（{todayGame.isHome ? "Home" : "Away"}）
            </Text>
            <Text>開始: {formatLocalTime(todayGame.startTimeUTC)}</Text>
            <Text>状態: {todayGame.status}</Text>
            {todayGame.score ? (
              <Text style={{ fontWeight: "700" }}>
                スコア: {todayGame.score.team} - {todayGame.score.opponent}
              </Text>
            ) : null}
            <Text style={{ marginTop: 6, textDecorationLine: "underline" }}>
              詳細を見る →
            </Text>
          </Pressable>
        )}
      </View>

      {/* 今日のイベント */}
      <View style={{ padding: 14, borderWidth: 1, borderRadius: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 8 }}>今日のイベント</Text>
        {data.todayEvents.length === 0 ? (
          <Text>イベントはありません。</Text>
        ) : (
          <View style={{ gap: 10 }}>
            {data.todayEvents.map((ev) => (
              <View key={ev.id} style={{ borderWidth: 1, padding: 10, borderRadius: 10 }}>
                <Text style={{ fontWeight: "700" }}>{ev.title}</Text>
                {ev.startTimeUTC ? <Text>{formatLocalTime(ev.startTimeUTC)}</Text> : null}
                {ev.location ? <Text>{ev.location}</Text> : null}
                {ev.url ? <Text style={{ opacity: 0.7 }}>{ev.url}</Text> : null}
              </View>
            ))}
          </View>
        )}
      </View>

      {/* 直近3試合 */}
      <View style={{ padding: 14, borderWidth: 1, borderRadius: 12 }}>
        <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 8 }}>最近の試合（3件）</Text>
        <View style={{ gap: 10 }}>
          {data.recentGames.map((g) => (
            <Pressable
              key={g.id}
              onPress={() => router.push(`/game/${g.id}`)}
              style={{ borderWidth: 1, padding: 10, borderRadius: 10 }}
            >
              <Text style={{ fontWeight: "700" }}>
                vs {g.opponentName}（{g.isHome ? "Home" : "Away"}）
              </Text>
              <Text>{formatLocalTime(g.startTimeUTC)}</Text>
              <Text>{g.score ? `${g.score.team} - ${g.score.opponent}` : "スコア未取得"}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          style={{ marginTop: 12, padding: 12, borderWidth: 1, borderRadius: 10 }}
          onPress={() => router.push("/games")}
        >
          <Text style={{ textAlign: "center" }}>すべての結果を見る →</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
