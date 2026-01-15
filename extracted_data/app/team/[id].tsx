import { View, Text, ScrollView, StyleSheet, useColorScheme, Pressable } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from "../../src/constants";
import { ThemedView, ThemedText } from "../../src/components";

// Mock data
const RECENT_RESULTS = [
  { id: "1", result: "win", score: "2-1" },
  { id: "2", result: "draw", score: "0-0" },
  { id: "3", result: "win", score: "3-2" },
  { id: "4", result: "loss", score: "1-2" },
  { id: "5", result: "win", score: "2-0" },
];

const STANDINGS_SNIPPET = [
  { rank: 1, team: "名古屋オーシャンズ", played: 32, gd: "+24", points: 65 },
  { rank: 2, team: "東京ブルーズ FC", played: 32, gd: "+18", points: 61, isTarget: true },
  { rank: 3, team: "浦和レッドダイアモンズ", played: 32, gd: "+12", points: 58 },
];

export default function TeamDetailScreen() {
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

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
      {/* Top App Bar */}
      <View style={[styles.appBar, { backgroundColor: colors.surface + "cc", borderBottomColor: colors.border }]}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={{ fontSize: 20, color: colors.text }}>‹</Text>
        </Pressable>
        <ThemedText size="lg" weight="bold">チーム詳細</ThemedText>
        <Pressable style={styles.favoriteButton}>
          <Text style={{ fontSize: 20 }}>⭐</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: colors.surface }]}>
          <View style={styles.teamLogo}>
            <Text style={{ fontSize: 64 }}>⚽</Text>
          </View>
          <ThemedText size="xxl" weight="extrabold" style={styles.teamName}>
            東京ブルーズ FC
          </ThemedText>
          <ThemedText variant="secondary">J1リーグ • 東京都</ThemedText>
          <View style={styles.favoriteBadge}>
            <Text style={{ fontSize: 12 }}>✓</Text>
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
                  i === 0 && { backgroundColor: colors.surface, ...Shadow.sm },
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

        {/* Recent Results Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText size="lg" weight="bold">直近の試合結果</ThemedText>
            <Text style={styles.seeAll}>すべて見る</Text>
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

        {/* Upcoming Match Section */}
        <View style={styles.section}>
          <ThemedText size="lg" weight="bold">今後の試合予定</ThemedText>

          <View style={[styles.upcomingCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.upcomingHeader}>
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
                <ThemedText weight="bold" size="xs">東京ブルーズ</ThemedText>
              </View>
              <ThemedText variant="muted" size="xl" weight="bold">VS</ThemedText>
              <View style={styles.matchupTeam}>
                <View style={[styles.matchupLogo, { backgroundColor: "#6b728020" }]}>
                  <Text style={{ fontSize: 24 }}>⚽</Text>
                </View>
                <ThemedText weight="bold" size="xs">横浜スターズ</ThemedText>
              </View>
            </View>

            <Pressable style={styles.ticketButton}>
              <Text style={styles.ticketButtonText}>チケットを購入</Text>
            </Pressable>
          </View>
        </View>

        {/* Standings Section */}
        <View style={styles.section}>
          <ThemedText size="lg" weight="bold">順位表 (J1)</ThemedText>

          <View style={[styles.standingsTable, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {/* Table Header */}
            <View style={[styles.tableHeader, { backgroundColor: colorScheme === "dark" ? "#1f2937" : "#f9fafb" }]}>
              <Text style={[styles.headerCell, styles.rankCol]}>順位</Text>
              <Text style={[styles.headerCell, styles.teamCol]}>チーム</Text>
              <Text style={[styles.headerCell, styles.statCol]}>試合</Text>
              <Text style={[styles.headerCell, styles.statCol]}>得失</Text>
              <Text style={[styles.headerCell, styles.statCol]}>勝点</Text>
            </View>

            {/* Table Rows */}
            {STANDINGS_SNIPPET.map((row) => (
              <View
                key={row.rank}
                style={[
                  styles.tableRow,
                  { borderBottomColor: colors.border },
                  row.isTarget && { backgroundColor: Colors.primary + "10" },
                ]}
              >
                <Text
                  style={[
                    styles.cell,
                    styles.rankCol,
                    { color: row.isTarget ? Colors.primary : colors.text },
                    row.isTarget && { fontWeight: "700" },
                  ]}
                >
                  {row.rank}
                </Text>
                <Text
                  style={[
                    styles.cell,
                    styles.teamCol,
                    { color: row.isTarget ? Colors.primary : colors.text },
                    row.isTarget && { fontWeight: "700" },
                  ]}
                  numberOfLines={1}
                >
                  {row.team}
                </Text>
                <Text style={[styles.cell, styles.statCol, { color: colors.text }]}>{row.played}</Text>
                <Text style={[styles.cell, styles.statCol, { color: colors.text }]}>{row.gd}</Text>
                <Text style={[styles.cell, styles.statCol, { color: colors.text, fontWeight: "700" }]}>{row.points}</Text>
              </View>
            ))}

            {/* See All Link */}
            <Pressable style={[styles.seeAllRow, { borderTopColor: colors.border }]}>
              <Text style={styles.seeAllText}>フル順位表を表示</Text>
            </Pressable>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 50,
    paddingBottom: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  favoriteButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    paddingVertical: Spacing.xl,
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
    ...Shadow.sm,
  },
  teamLogo: {
    width: 128,
    height: 128,
    borderRadius: BorderRadius.xl,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  teamName: {
    marginTop: Spacing.sm,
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
  upcomingCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.lg,
    ...Shadow.sm,
  },
  upcomingHeader: {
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
  standingsTable: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  tableHeader: {
    flexDirection: "row",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  headerCell: {
    fontSize: FontSize.xs,
    fontWeight: "700",
    color: "#6b7280",
    textTransform: "uppercase",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
  },
  cell: {
    fontSize: FontSize.sm,
  },
  rankCol: {
    width: 40,
    textAlign: "center",
  },
  teamCol: {
    flex: 1,
  },
  statCol: {
    width: 50,
    textAlign: "center",
  },
  seeAllRow: {
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    alignItems: "center",
  },
  seeAllText: {
    color: Colors.primary,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
});
