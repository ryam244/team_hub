import { View, Text, Pressable, ActivityIndicator, Linking, ScrollView } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { getGameDetail } from "../../src/data/api/sportsApi";
import { formatLocalTime } from "../../src/utils/date";

export default function GameDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["gameDetail", id],
    enabled: !!id,
    queryFn: async () => {
      if (!id) return null;
      return getGameDetail(id);
    },
  });

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
        <Text>試合情報が見つかりませんでした。</Text>
        <Pressable
          style={{ marginTop: 12, padding: 12, borderWidth: 1, borderRadius: 10 }}
          onPress={() => refetch()}
        >
          <Text style={{ textAlign: "center" }}>再取得</Text>
        </Pressable>
        <Pressable
          style={{ marginTop: 12, padding: 12, borderWidth: 1, borderRadius: 10 }}
          onPress={() => router.back()}
        >
          <Text style={{ textAlign: "center" }}>戻る</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 14 }}>
      <Pressable onPress={() => router.back()}>
        <Text style={{ textDecorationLine: "underline" }}>← 戻る</Text>
      </Pressable>

      <Text style={{ fontSize: 22, fontWeight: "700" }}>試合詳細</Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 14, gap: 6 }}>
        <Text style={{ fontSize: 16, fontWeight: "700" }}>
          vs {data.game.opponentName}（{data.game.isHome ? "Home" : "Away"}）
        </Text>
        <Text>{formatLocalTime(data.game.startTimeUTC)}</Text>
        <Text>状態: {data.game.status}</Text>
        {data.game.score ? (
          <Text style={{ fontWeight: "700" }}>
            スコア: {data.game.score.team} - {data.game.score.opponent}
          </Text>
        ) : (
          <Text>スコア未取得</Text>
        )}
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 14, gap: 8 }}>
        <Text style={{ fontSize: 16, fontWeight: "700" }}>主要スタッツ</Text>
        {Object.keys(data.stats.teamStats ?? {}).length === 0 ? (
          <Text>スタッツはまだありません。</Text>
        ) : (
          <View style={{ gap: 6 }}>
            {Object.entries(data.stats.teamStats ?? {}).map(([k, v]) => (
              <Text key={k}>
                {k}: {String(v)}
              </Text>
            ))}
          </View>
        )}
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 14, gap: 8 }}>
        <Text style={{ fontSize: 16, fontWeight: "700" }}>ハイライト</Text>

        {data.highlights.length === 0 ? (
          <Text>見つかりませんでした。後で再度確認してください。</Text>
        ) : (
          <View style={{ gap: 10 }}>
            {data.highlights.map((h) => (
              <Pressable
                key={h.url}
                style={{ padding: 12, borderWidth: 1, borderRadius: 10 }}
                onPress={() => Linking.openURL(h.url)}
              >
                <Text style={{ fontWeight: "700" }}>{h.title}</Text>
                <Text style={{ textDecorationLine: "underline", marginTop: 4 }}>
                  動画を開く →
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
