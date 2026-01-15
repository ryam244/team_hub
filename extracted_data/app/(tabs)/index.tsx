import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  useColorScheme,
  RefreshControl,
} from "react-native";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { BlurView } from "expo-blur";

import { useTeamStore } from "../../src/state/teamStore";
import { useSettingsStore } from "../../src/state/settingsStore";
import { getHomeSummary } from "../../src/data/api/sportsApi";
import { scheduleGameStartNotificationIfEnabled } from "../../src/services/notifications/notificationService";
import { Colors, Spacing, BorderRadius, FontSize, ComponentSize } from "../../src/constants";
import { ThemedView, ThemedText, DateChips, generateDateRange, SectionHeader, GameCard } from "../../src/components";

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const selectedTeamId = useTeamStore((s) => s.selectedTeamId);
  const hydrateTeam = useTeamStore((s) => s.hydrate);

  const settings = useSettingsStore((s) => s.settings);
  const hydrateSettings = useSettingsStore((s) => s.hydrate);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const dateChips = useMemo(() => generateDateRange(new Date(), 2), []);

  useEffect(() => {
    hydrateSettings();
    hydrateTeam();
  }, [hydrateSettings, hydrateTeam]);

  useEffect(() => {
    if (selectedTeamId === null) return;
    if (!selectedTeamId) router.replace("/onboarding/team-select");
  }, [selectedTeamId]);

  const queryKey = useMemo(() => ["homeSummary", selectedTeamId], [selectedTeamId]);

  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey,
    enabled: !!selectedTeamId,
    queryFn: async () => {
      if (!selectedTeamId) return null;
      const summary = await getHomeSummary(selectedTeamId);

      if (summary?.todayGame && settings.notifications.enabled) {
        await scheduleGameStartNotificationIfEnabled(summary.todayGame, settings);
      }

      return summary;
    },
  });

  // Loading states
  if (selectedTeamId === null || !selectedTeamId) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <ThemedText style={styles.loadingText}>
          {selectedTeamId === null ? "読み込み中..." : "チーム選択へ移動中..."}
        </ThemedText>
      </ThemedView>
    );
  }

  if (isLoading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <ThemedText style={styles.loadingText}>データを取得中...</ThemedText>
      </ThemedView>
    );
  }

  if (!data) {
    return (
      <ThemedView style={styles.errorContainer}>
        <ThemedText size="lg" weight="bold">データを取得できませんでした</ThemedText>
        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryButtonText}>再取得</Text>
        </Pressable>
      </ThemedView>
    );
  }

  const todayGame = data.todayGame;

  return (
    <ThemedView style={styles.container}>
      {/* Top App Bar */}
      <View style={[styles.appBar, { backgroundColor: colors.surface + "cc", borderBottomColor: colors.border }]}>
        <View style={styles.appBarContent}>
          <View style={styles.appBarIcon}>
            <Text style={{ fontSize: 24 }}>🏆</Text>
          </View>
          <ThemedText size="xl" weight="bold">ホーム</ThemedText>
          <Pressable style={[styles.searchButton, { backgroundColor: colorScheme === "dark" ? "#374151" : "#f3f4f6" }]}>
            <Text>🔍</Text>
          </Pressable>
        </View>

        {/* Date Chips */}
        <DateChips
          dates={dateChips}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </View>

      {/* Main Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={refetch}
            tintColor={Colors.primary}
          />
        }
      >
        {/* Today's Game Section */}
        <SectionHeader
          title="今日の試合"
          icon="⚾"
          badge={todayGame?.status === "live" ? "live" : undefined}
        />

        <View style={styles.cardContainer}>
          {!todayGame ? (
            <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={{ fontSize: 32, marginBottom: Spacing.sm }}>📅</Text>
              <ThemedText variant="secondary">今日は試合がありません</ThemedText>
              <ThemedText variant="muted" size="sm">次の試合をお楽しみに</ThemedText>
            </View>
          ) : (
            <GameCard
              homeTeam={{
                name: todayGame.isHome ? "マイチーム" : todayGame.opponentName,
                shortName: todayGame.isHome ? "MY" : "OP",
                color: todayGame.isHome ? Colors.primary : "#6b7280",
              }}
              awayTeam={{
                name: todayGame.isHome ? todayGame.opponentName : "マイチーム",
                shortName: todayGame.isHome ? "OP" : "MY",
                color: todayGame.isHome ? "#6b7280" : Colors.primary,
              }}
              homeScore={todayGame.score?.team}
              awayScore={todayGame.score?.opponent}
              status={todayGame.status === "live" ? "live" : todayGame.status === "finished" ? "finished" : "upcoming"}
              statusText={todayGame.status === "live" ? "LIVE" : undefined}
              venue="Stadium"
              startTime={new Date(todayGame.startTimeUTC).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}
              onPress={() => router.push(`/game/${todayGame.id}`)}
            />
          )}
        </View>

        {/* Events Section */}
        <SectionHeader
          title="今日のイベント"
          icon="📣"
          onSeeAll={() => {}}
        />

        <View style={styles.cardContainer}>
          {data.todayEvents.length === 0 ? (
            <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={{ fontSize: 32, marginBottom: Spacing.sm }}>🎉</Text>
              <ThemedText variant="secondary">イベントはありません</ThemedText>
            </View>
          ) : (
            <View style={styles.eventList}>
              {data.todayEvents.map((ev) => (
                <View
                  key={ev.id}
                  style={[styles.eventCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={[styles.eventTypeBadge, { backgroundColor: Colors.primary + "15" }]}>
                    <Text style={{ fontSize: 16 }}>
                      {ev.type === "fan" ? "🎤" : ev.type === "goods" ? "🛍️" : "📌"}
                    </Text>
                  </View>
                  <View style={styles.eventInfo}>
                    <ThemedText weight="bold">{ev.title}</ThemedText>
                    {ev.location && (
                      <ThemedText variant="muted" size="sm">{ev.location}</ThemedText>
                    )}
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Recent Games Section */}
        <SectionHeader
          title="最近の試合"
          icon="📊"
          onSeeAll={() => router.push("/games")}
        />

        <View style={styles.cardContainer}>
          {data.recentGames.map((g) => (
            <GameCard
              key={g.id}
              homeTeam={{
                name: g.isHome ? "マイチーム" : g.opponentName,
                shortName: g.isHome ? "MY" : "OP",
                color: g.isHome ? Colors.primary : "#6b7280",
              }}
              awayTeam={{
                name: g.isHome ? g.opponentName : "マイチーム",
                shortName: g.isHome ? "OP" : "MY",
                color: g.isHome ? "#6b7280" : Colors.primary,
              }}
              homeScore={g.score?.team ?? 0}
              awayScore={g.score?.opponent ?? 0}
              status="finished"
              venue="Stadium"
              onPress={() => router.push(`/game/${g.id}`)}
            />
          ))}
        </View>

        {/* Bottom Padding */}
        <View style={{ height: ComponentSize.tabBarHeight + Spacing.xl }} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.md,
  },
  loadingText: {
    marginTop: Spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  retryButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
  },
  retryButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  appBar: {
    paddingTop: 50,
    borderBottomWidth: 1,
  },
  appBarContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  appBarIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  cardContainer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  emptyCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
  },
  eventList: {
    gap: Spacing.md,
  },
  eventCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
  eventTypeBadge: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  eventInfo: {
    flex: 1,
    gap: Spacing.xs,
  },
});
