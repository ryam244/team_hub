import {
  View,
  Text,
  Pressable,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { Colors, Spacing, BorderRadius, FontSize, Shadow } from "../../constants";

export type GameStatus = "live" | "upcoming" | "finished";

export type GameCardProps = {
  homeTeam: {
    name: string;
    shortName: string;
    color: string;
  };
  awayTeam: {
    name: string;
    shortName: string;
    color: string;
  };
  homeScore?: number;
  awayScore?: number;
  status: GameStatus;
  statusText?: string; // e.g., "9回表", "試合終了"
  venue: string;
  startTime?: string;
  onPress?: () => void;
  onPressLive?: () => void;
  onPressHighlight?: () => void;
};

export function GameCard({
  homeTeam,
  awayTeam,
  homeScore,
  awayScore,
  status,
  statusText,
  venue,
  startTime,
  onPress,
  onPressLive,
  onPressHighlight,
}: GameCardProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  if (status === "live") {
    return (
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.liveContent}>
          {/* Home Team */}
          <View style={styles.teamColumn}>
            <View style={[styles.teamLogo, { backgroundColor: homeTeam.color }]}>
              <Text style={styles.teamLogoText}>{homeTeam.shortName}</Text>
            </View>
            <Text style={[styles.teamName, { color: colors.text }]}>{homeTeam.name}</Text>
          </View>

          {/* Score */}
          <View style={styles.scoreColumn}>
            <Text style={[styles.statusLive, { color: Colors.primary }]}>{statusText}</Text>
            <Text style={[styles.score, { color: colors.text }]}>
              {homeScore} - {awayScore}
            </Text>
            <Text style={styles.venue}>{venue}</Text>
          </View>

          {/* Away Team */}
          <View style={styles.teamColumn}>
            <View style={[styles.teamLogo, { backgroundColor: awayTeam.color }]}>
              <Text style={styles.teamLogoText}>{awayTeam.shortName}</Text>
            </View>
            <Text style={[styles.teamName, { color: colors.text }]}>{awayTeam.name}</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.button, styles.buttonSecondary]}
            onPress={onPress}
          >
            <Text style={[styles.buttonText, { color: Colors.primary }]}>試合速報</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.buttonPrimary]}
            onPress={onPressLive}
          >
            <Text style={styles.buttonTextWhite}>ライブ視聴</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (status === "finished") {
    return (
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.finishedContent}>
          {/* Home Team */}
          <View style={styles.finishedTeam}>
            <View style={[styles.teamLogoSmall, { backgroundColor: homeTeam.color }]}>
              <Text style={styles.teamLogoTextSmall}>{homeTeam.shortName}</Text>
            </View>
            <Text style={[styles.teamNameSmall, { color: colors.text }]}>{homeTeam.name}</Text>
          </View>

          {/* Score */}
          <View style={styles.finishedScore}>
            <Text style={[styles.scoreSmall, { color: colors.text }]}>
              {homeScore} - {awayScore}
            </Text>
            <Text style={styles.statusFinished}>試合終了</Text>
          </View>

          {/* Away Team */}
          <View style={[styles.finishedTeam, styles.finishedTeamRight]}>
            <Text style={[styles.teamNameSmall, { color: colors.text }]}>{awayTeam.name}</Text>
            <View style={[styles.teamLogoSmall, { backgroundColor: awayTeam.color }]}>
              <Text style={styles.teamLogoTextSmall}>{awayTeam.shortName}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.finishedFooter}>
          <Text style={styles.venue}>{venue}</Text>
          <Pressable
            style={[styles.buttonSmall, { backgroundColor: colorScheme === "dark" ? "#374151" : "#f3f4f6" }]}
            onPress={onPressHighlight}
          >
            <Text style={[styles.buttonTextSmall, { color: Colors.primary }]}>ハイライト</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // Upcoming
  return (
    <Pressable
      style={[styles.card, styles.cardUpcoming, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={onPress}
    >
      <View style={styles.upcomingContent}>
        <View style={styles.upcomingInfo}>
          <Text style={styles.venueSmall}>{venue}</Text>
          <Text style={[styles.matchup, { color: colors.text }]}>
            {homeTeam.name} vs {awayTeam.name}
          </Text>
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{startTime} 開始予定</Text>
          </View>
          <Pressable style={[styles.buttonSmall, { backgroundColor: colorScheme === "dark" ? "#374151" : "#f3f4f6", marginTop: Spacing.lg }]}>
            <Text style={[styles.buttonTextSmall, { color: colors.text }]}>詳細データ</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: Spacing.lg,
    ...Shadow.sm,
  },
  cardUpcoming: {
    flexDirection: "row",
  },
  liveContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  teamColumn: {
    flex: 1,
    alignItems: "center",
    gap: Spacing.sm,
  },
  teamLogo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  teamLogoText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: FontSize.xl,
    fontStyle: "italic",
  },
  teamName: {
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  scoreColumn: {
    flex: 1,
    alignItems: "center",
    gap: Spacing.xs,
  },
  statusLive: {
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  score: {
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -1,
  },
  venue: {
    fontSize: FontSize.xs,
    color: "#9ca3af",
    textTransform: "uppercase",
    fontWeight: "700",
    letterSpacing: 1,
  },
  buttonRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  button: {
    flex: 1,
    height: 36,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: Colors.primary,
  },
  buttonSecondary: {
    backgroundColor: "rgba(19, 91, 236, 0.1)",
  },
  buttonText: {
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  buttonTextWhite: {
    fontSize: FontSize.xs,
    fontWeight: "700",
    color: "#fff",
  },
  finishedContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  finishedTeam: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  finishedTeamRight: {
    justifyContent: "flex-end",
  },
  teamLogoSmall: {
    width: 32,
    height: 32,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  teamLogoTextSmall: {
    color: "#fff",
    fontWeight: "700",
    fontSize: FontSize.xs,
  },
  teamNameSmall: {
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  finishedScore: {
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
  },
  scoreSmall: {
    fontSize: FontSize.xl,
    fontWeight: "900",
  },
  statusFinished: {
    fontSize: FontSize.xs,
    color: "#9ca3af",
    fontWeight: "700",
  },
  divider: {
    height: 1,
  },
  finishedFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  buttonSmall: {
    paddingHorizontal: Spacing.lg,
    height: 32,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: Spacing.xs,
  },
  buttonTextSmall: {
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  upcomingContent: {
    flex: 1,
  },
  upcomingInfo: {
    gap: Spacing.xs,
  },
  venueSmall: {
    fontSize: FontSize.xs,
    color: "#9ca3af",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  matchup: {
    fontSize: FontSize.lg,
    fontWeight: "700",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  timeText: {
    fontSize: FontSize.sm,
    color: "#6b7280",
    fontWeight: "500",
  },
});
