import { View, Text, ScrollView, StyleSheet, useColorScheme, Image, Pressable } from "react-native";
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from "../../src/constants";
import { ThemedView, ThemedText } from "../../src/components";

// Mock news data
const NEWS = [
  {
    id: "1",
    title: "東京ブルーズ、リーグ首位に肉薄！連勝街道で勢い加速",
    category: "試合レポート",
    date: "2時間前",
    imageUrl: "https://picsum.photos/400/200?random=1",
  },
  {
    id: "2",
    title: "新外国人選手が加入決定、来季の戦力強化へ",
    category: "移籍情報",
    date: "5時間前",
    imageUrl: "https://picsum.photos/400/200?random=2",
  },
  {
    id: "3",
    title: "今週末のホームゲーム、チケット残りわずか",
    category: "お知らせ",
    date: "1日前",
    imageUrl: null,
  },
  {
    id: "4",
    title: "監督インタビュー：「チームの成長を実感している」",
    category: "インタビュー",
    date: "2日前",
    imageUrl: "https://picsum.photos/400/200?random=3",
  },
];

export default function NewsScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <ThemedText size="xl" weight="bold">ニュース</ThemedText>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryChips}
        >
          {["すべて", "試合", "移籍", "お知らせ", "インタビュー"].map((cat, i) => (
            <View
              key={cat}
              style={[
                styles.categoryChip,
                i === 0
                  ? { backgroundColor: Colors.primary }
                  : { backgroundColor: colorScheme === "dark" ? "#374151" : "#f3f4f6" },
              ]}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  { color: i === 0 ? "#fff" : colors.textSecondary },
                ]}
              >
                {cat}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Featured News */}
        {NEWS[0] && (
          <Pressable style={styles.featuredCard}>
            <View
              style={[
                styles.featuredImage,
                { backgroundColor: colorScheme === "dark" ? "#374151" : "#e5e7eb" },
              ]}
            >
              <Text style={{ fontSize: 48 }}>📰</Text>
            </View>
            <View style={[styles.featuredContent, { backgroundColor: colors.surface }]}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{NEWS[0].category}</Text>
              </View>
              <ThemedText weight="bold" size="lg" style={{ marginTop: Spacing.sm }}>
                {NEWS[0].title}
              </ThemedText>
              <ThemedText variant="muted" size="sm" style={{ marginTop: Spacing.xs }}>
                {NEWS[0].date}
              </ThemedText>
            </View>
          </Pressable>
        )}

        {/* News List */}
        <View style={styles.newsList}>
          {NEWS.slice(1).map((item) => (
            <Pressable
              key={item.id}
              style={[styles.newsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={styles.newsCardContent}>
                <View style={styles.categoryBadgeSmall}>
                  <Text style={styles.categoryBadgeTextSmall}>{item.category}</Text>
                </View>
                <ThemedText weight="bold" numberOfLines={2}>
                  {item.title}
                </ThemedText>
                <ThemedText variant="muted" size="sm" style={{ marginTop: Spacing.xs }}>
                  {item.date}
                </ThemedText>
              </View>
              {item.imageUrl && (
                <View
                  style={[
                    styles.newsCardImage,
                    { backgroundColor: colorScheme === "dark" ? "#374151" : "#e5e7eb" },
                  ]}
                >
                  <Text style={{ fontSize: 24 }}>📷</Text>
                </View>
              )}
            </Pressable>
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
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  categoryChips: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  categoryChipText: {
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  featuredCard: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    ...Shadow.md,
  },
  featuredImage: {
    height: 180,
    alignItems: "center",
    justifyContent: "center",
  },
  featuredContent: {
    padding: Spacing.lg,
  },
  categoryBadge: {
    backgroundColor: Colors.primary + "15",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    alignSelf: "flex-start",
  },
  categoryBadgeText: {
    color: Colors.primary,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  newsList: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  newsCard: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
  newsCardContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  newsCardImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryBadgeSmall: {
    backgroundColor: Colors.primary + "15",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    alignSelf: "flex-start",
  },
  categoryBadgeTextSmall: {
    color: Colors.primary,
    fontSize: FontSize.xs,
    fontWeight: "600",
  },
});
