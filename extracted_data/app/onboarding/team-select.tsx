import { View, Text, FlatList, Pressable } from "react-native";
import { router } from "expo-router";
import { TEAMS } from "../../src/data/api/mockData";
import { useTeamStore } from "../../src/state/teamStore";

export default function TeamSelectScreen() {
  const setTeam = useTeamStore((s) => s.setTeam);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 12 }}>
        チームを選択
      </Text>
      <Text style={{ marginBottom: 12, opacity: 0.7 }}>
        MVPでは1チームのみ選択（Proで複数対応へ拡張可能）
      </Text>

      <FlatList
        data={TEAMS}
        keyExtractor={(t) => t.id}
        contentContainerStyle={{ gap: 10, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <Pressable
            style={{ borderWidth: 1, borderRadius: 12, padding: 14 }}
            onPress={async () => {
              await setTeam(item.id);
              router.replace("/(tabs)");
            }}
          >
            <Text style={{ fontWeight: "700", fontSize: 16 }}>{item.name}</Text>
            <Text style={{ opacity: 0.7 }}>{item.leagueId}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
