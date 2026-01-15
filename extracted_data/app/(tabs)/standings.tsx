import { View, Text, ScrollView, StyleSheet, useColorScheme } from "react-native";
import { Colors, Spacing, BorderRadius, FontSize } from "../../src/constants";
import { ThemedView, ThemedText } from "../../src/components";

// Mock standings data
const STANDINGS = [
  { rank: 1, team: "名古屋オーシャンズ", played: 32, gd: "+24", points: 65 },
  { rank: 2, team: "東京ブルーズ FC", played: 32, gd: "+18", points: 61, isMyTeam: true },
  { rank: 3, team: "浦和レッドダイアモンズ", played: 32, gd: "+12", points: 58 },
  { rank: 4, team: "川崎フロンターレ", played: 32, gd: "+10", points: 55 },
  { rank: 5, team: "横浜F・マリノス", played: 32, gd: "+8", points: 52 },
  { rank: 6, team: "鹿島アントラーズ", played: 32, gd: "+5", points: 48 },
  { rank: 7, team: "サンフレッチェ広島", played: 32, gd: "+3", points: 45 },
  { rank: 8, team: "FC東京", played: 32, gd: "+1", points: 42 },
];

export default function StandingsScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <ThemedText size="xl" weight="bold">順位表</ThemedText>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* League Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.leagueChips}
        >
          {["J1リーグ", "プロ野球", "B.LEAGUE"].map((league, i) => (
            <View
              key={league}
              style={[
                styles.leagueChip,
                i === 0
                  ? { backgroundColor: Colors.primary }
                  : { backgroundColor: colorScheme === "dark" ? "#374151" : "#f3f4f6" },
              ]}
            >
              <Text
                style={[
                  styles.leagueChipText,
                  { color: i === 0 ? "#fff" : colors.textSecondary },
                ]}
              >
                {league}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Standings Table */}
        <View style={[styles.tableContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {/* Table Header */}
          <View style={[styles.tableHeader, { backgroundColor: colorScheme === "dark" ? "#1f2937" : "#f9fafb" }]}>
            <Text style={[styles.headerCell, styles.rankCell]}>順位</Text>
            <Text style={[styles.headerCell, styles.teamCell]}>チーム</Text>
            <Text style={[styles.headerCell, styles.statCell]}>試合</Text>
            <Text style={[styles.headerCell, styles.statCell]}>得失</Text>
            <Text style={[styles.headerCell, styles.statCell]}>勝点</Text>
          </View>

          {/* Table Rows */}
          {STANDINGS.map((row, i) => (
            <View
              key={row.rank}
              style={[
                styles.tableRow,
                { borderBottomColor: colors.border },
                row.isMyTeam && { backgroundColor: Colors.primary + "10" },
              ]}
            >
              <Text
                style={[
                  styles.cell,
                  styles.rankCell,
                  { color: row.isMyTeam ? Colors.primary : colors.text },
                  row.isMyTeam && { fontWeight: "700" },
                ]}
              >
                {row.rank}
              </Text>
              <Text
                style={[
                  styles.cell,
                  styles.teamCell,
                  { color: row.isMyTeam ? Colors.primary : colors.text },
                  row.isMyTeam && { fontWeight: "700" },
                ]}
                numberOfLines={1}
              >
                {row.team}
              </Text>
              <Text style={[styles.cell, styles.statCell, { color: colors.text }]}>{row.played}</Text>
              <Text style={[styles.cell, styles.statCell, { color: colors.text }]}>{row.gd}</Text>
              <Text
                style={[
                  styles.cell,
                  styles.statCell,
                  { color: colors.text, fontWeight: "700" },
                ]}
              >
                {row.points}
              </Text>
            </View>
          ))}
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
  header: {
    paddingTop: 60,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
  },
  scrollView: {
    flex: 1,
  },
  leagueChips: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  leagueChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  leagueChipText: {
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  tableContainer: {
    marginHorizontal: Spacing.lg,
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
  rankCell: {
    width: 40,
    textAlign: "center",
  },
  teamCell: {
    flex: 1,
  },
  statCell: {
    width: 50,
    textAlign: "center",
  },
});
