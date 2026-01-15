import { View, Text, FlatList, Pressable, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";

import { useTeamStore } from "../../src/state/teamStore";
import { getGames } from "../../src/data/api/sportsApi";
import { formatLocalTime } from "../../src/utils/date";

export default function GamesScreen() {
  const selectedTeamId = useTeamStore((s) => s.selectedTeamId);

  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["games", selectedTeamId],
    enabled: !!selectedTeamId,
    queryFn: async () => {
      if (!selectedTeamId) return [];
      return getGames(selectedTeamId, { limit: 30, cursor: null });
    },
  });

  if (!selectedTeamId) {
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 16 }}>
        <Text>チーム未選択です。</Text>
        <Pressable
          style={{ marginTop: 12, padding: 12, borderWidth: 1, borderRadius: 10 }}
          onPress={() => router.replace("/onboarding/team-select")}
        >
          <Text style={{ textAlign: "center" }}>チームを選択する</Text>
        </Pressable>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 10, textAlign: "center" }}>Loading games...</Text>
      </View>
    );
  }

  const games = data ?? [];

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>試合結果一覧</Text>
        <Pressable onPress={() => refetch()}>
          <Text>{isFetching ? "更新中..." : "更新"}</Text>
        </Pressable>
      </View>

      <FlatList
        data={games}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 10, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/game/${item.id}`)}
            style={{ borderWidth: 1, borderRadius: 12, padding: 12 }}
          >
            <Text style={{ fontWeight: "700" }}>
              vs {item.opponentName}（{item.isHome ? "Home" : "Away"}）
            </Text>
            <Text>{formatLocalTime(item.startTimeUTC)}</Text>
            <Text>状態: {item.status}</Text>
            <Text style={{ marginTop: 4 }}>
              {item.score ? `スコア: ${item.score.team} - ${item.score.opponent}` : "スコア未取得"}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
