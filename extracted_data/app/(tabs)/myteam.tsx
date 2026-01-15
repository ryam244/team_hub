import { View, Text, ScrollView, StyleSheet, useColorScheme, Pressable } from "react-native";
import { router } from "expo-router";
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from "../../src/constants";
import { ThemedView, ThemedText } from "../../src/components";
import { useTeamStore } from "../../src/state/teamStore";

// Mock recent results
const RECENT_RESULTS = [
  { id: "1", result: "win", score: "2-1" },
  { id: "2", result: "draw", score: "0-0" },
  { id: "3", result: "win", score: "3-2" },
  { id: "4", result: "loss", score: "1-2" },
  { id: "5", result: "win", score: "2-0" },
];

export default function MyTeamScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const selectedTeamId = useTeamStore((s) => s.selectedTeamId);

  const getResultStyle = (result: string) => {
    switch (result) {
      case "win":
        return { bg: Colors.successLight, color: Colors.success, icon: "✓" };
      case "loss":
        return { bg: Colors.errorLight, color: Colors.error, icon: "✕" };
      default:
        return { bg: "#e5e7eb", color: "#6b7280", icon: "−" };
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Team Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: colors.surface }]}>
          <View style={styles.teamLogo}>
            <Text style={{ fontSize: 48 }}>⚽</Text>
          </View>
          <ThemedText size="xxl" weight="extrabold" style={styles.teamName}>
            東京ブルーズ FC
          </ThemedText>
          <ThemedText variant="secondary">J1リーグ • 東京都</ThemedText>
          <View style={styles.favoriteBadge}>
            <Text style={{ fontSize: 12 }}>⭐</Text>
            <Text style={styles.favoriteBadgeText}>お気に入り登録済み</Text>
          </View>
        </View>

        {/* Segment Buttons */}
        <View style={[styles.segmentContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <View style={[styles.segmentButtons, { backgroundColor: colorScheme === "dark" ? "#1f2937" : "#f3f4f6" }]}>
            {["概要", "選手", "統計"].map((tab, i) => (
              <Pressable
                key={tab}
                style={[
                  styles.segmentButton,
                  i === 0 && { backgroundColor: colors.surface },
                ]}
              >
                <Text
                  style={[
                    styles.segmentText,
                    { color: i === 0 ? Colors.primary : colors.textSecondary },
                  ]}
                >
                  {tab}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Recent Results */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText size="lg" weight="bold">直近の試合結果</ThemedText>
            <Pressable onPress={() => router.push("/games")}>
              <Text style={styles.seeAll}>すべて見る</Text>
            </Pressable>
          </View>

          <View style={styles.resultsGrid}>
            {RECENT_RESULTS.map((item) => {
              const style = getResultStyle(item.result);
              return (
                <View
                  key={item.id}
                  style={[styles.resultCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={[styles.resultIcon, { backgroundColor: style.bg }]}>
                    <Text style={[styles.resultIconText, { color: style.color }]}>{style.icon}</Text>
                  </View>
                  <ThemedText weight="bold" size="sm">{item.score}</ThemedText>
                  <ThemedText variant="muted" size="xs">
                    {item.result === "win" ? "W" : item.result === "loss" ? "L" : "D"}
                  </ThemedText>
                </View>
              );
            })}
          </View>
        </View>

        {/* Next Match */}
        <View style={styles.section}>
          <ThemedText size="lg" weight="bold">今後の試合予定</ThemedText>

          <View style={[styles.nextMatchCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.nextMatchHeader}>
              <View style={[styles.dateTag, { backgroundColor: colorScheme === "dark" ? "#374151" : "#f3f4f6" }]}>
                <Text style={[styles.dateTagText, { color: colors.textSecondary }]}>2024年1月24日 (金) 19:00</Text>
              </View>
              <Text style={styles.venueText}>国立競技場</Text>
            </View>

            <View style={styles.matchupRow}>
              <View style={styles.matchupTeam}>
                <View style={[styles.matchupLogo, { backgroundColor: Colors.primary + "20" }]}>
                  <Text style={{ fontSize: 24 }}>⚽</Text>
                </View>
                <ThemedText weight="bold" size="sm">東京ブルーズ</ThemedText>
              </View>
              <ThemedText variant="muted" size="xl" weight="bold">VS</ThemedText>
              <View style={styles.matchupTeam}>
                <View style={[styles.matchupLogo, { backgroundColor: "#6b728020" }]}>
                  <Text style={{ fontSize: 24 }}>⚽</Text>
                </View>
                <ThemedText weight="bold" size="sm">横浜スターズ</ThemedText>
              </View>
            </View>

            <Pressable style={styles.ticketButton}>
              <Text style={styles.ticketButtonText}>チケットを購入</Text>
            </Pressable>
          </View>
        </View>

        {/* Settings Link */}
        <View style={styles.section}>
          <Pressable
            style={[styles.settingsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={() => router.push("/settings")}
          >
            <Text style={{ fontSize: 20 }}>⚙️</Text>
            <ThemedText weight="bold">設定</ThemedText>
            <View style={{ flex: 1 }} />
            <Text style={{ color: colors.textSecondary }}>›</Text>
          </Pressable>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    paddingTop: 60,
    paddingBottom: Spacing.xl,
    alignItems: "center",
    gap: Spacing.sm,
    ...Shadow.sm,
  },
  teamLogo: {
    width: 128,
    height: 128,
    borderRadius: BorderRadius.xl,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  teamName: {
    textAlign: "center",
  },
  favoriteBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    backgroundColor: Colors.primary + "15",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.sm,
  },
  favoriteBadgeText: {
    color: Colors.primary,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  segmentContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  segmentButtons: {
    flexDirection: "row",
    borderRadius: BorderRadius.lg,
    padding: 4,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: "center",
  },
  segmentText: {
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  section: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  seeAll: {
    color: Colors.primary,
    fontSize: FontSize.sm,
    fontWeight: "500",
  },
  resultsGrid: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  resultCard: {
    flex: 1,
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.sm,
    ...Shadow.sm,
  },
  resultIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  resultIconText: {
    fontSize: FontSize.lg,
    fontWeight: "700",
  },
  nextMatchCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.lg,
    ...Shadow.sm,
  },
  nextMatchHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  dateTagText: {
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  venueText: {
    color: Colors.primary,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  matchupRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.sm,
  },
  matchupTeam: {
    alignItems: "center",
    gap: Spacing.sm,
    flex: 1,
  },
  matchupLogo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  ticketButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    ...Shadow.md,
  },
  ticketButtonText: {
    color: "#fff",
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  settingsCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
});
