import { View, Text, Pressable, StyleSheet, useColorScheme } from "react-native";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants";

type SectionHeaderProps = {
  title: string;
  icon?: string;
  badge?: "live" | string;
  onSeeAll?: () => void;
};

export function SectionHeader({ title, icon, badge, onSeeAll }: SectionHeaderProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {badge && (
          <View
            style={[
              styles.badge,
              badge === "live" && styles.badgeLive,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                badge === "live" && styles.badgeTextLive,
              ]}
            >
              {badge === "live" ? "LIVE" : badge}
            </Text>
          </View>
        )}
      </View>
      {onSeeAll && (
        <Pressable onPress={onSeeAll}>
          <Text style={styles.seeAll}>すべて見る</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.sm,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  icon: {
    fontSize: FontSize.xl,
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    backgroundColor: "rgba(19, 91, 236, 0.1)",
  },
  badgeLive: {
    backgroundColor: "rgba(19, 91, 236, 0.1)",
  },
  badgeText: {
    fontSize: FontSize.xs,
    fontWeight: "700",
    color: Colors.primary,
  },
  badgeTextLive: {
    color: Colors.primary,
  },
  seeAll: {
    fontSize: FontSize.sm,
    fontWeight: "500",
    color: Colors.primary,
  },
});
