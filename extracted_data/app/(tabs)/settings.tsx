import { View, Text, Pressable, Switch } from "react-native";
import { router } from "expo-router";
import { useTeamStore } from "../../src/state/teamStore";
import { useSettingsStore } from "../../src/state/settingsStore";

export default function SettingsScreen() {
  const selectedTeamId = useTeamStore((s) => s.selectedTeamId);
  const clearTeam = useTeamStore((s) => s.clearTeam);

  const settings = useSettingsStore((s) => s.settings);
  const setNotificationsEnabled = useSettingsStore((s) => s.setNotificationsEnabled);

  return (
    <View style={{ flex: 1, padding: 16, gap: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>Settings</Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>チーム</Text>
        <Text>現在: {selectedTeamId || "未選択"}</Text>

        <Pressable
          style={{ marginTop: 8, padding: 12, borderWidth: 1, borderRadius: 10 }}
          onPress={() => router.push("/onboarding/team-select")}
        >
          <Text style={{ textAlign: "center" }}>チームを変更する</Text>
        </Pressable>

        <Pressable
          style={{ marginTop: 8, padding: 12, borderWidth: 1, borderRadius: 10 }}
          onPress={() => clearTeam()}
        >
          <Text style={{ textAlign: "center" }}>チーム選択を解除</Text>
        </Pressable>
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>通知</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Text>試合開始前通知</Text>
          <Switch value={settings.notifications.enabled} onValueChange={setNotificationsEnabled} />
        </View>

        <Text style={{ fontSize: 12, opacity: 0.7 }}>
          ※通知はOSの許可が必要です（Homeで自動的に要求されます）
        </Text>
      </View>
    </View>
  );
}
