import { Tabs } from "expo-router";
import { View, Text, StyleSheet, useColorScheme } from "react-native";
import { Colors, Spacing, ComponentSize, FontSize } from "../../src/constants";

type TabIconProps = {
  focused: boolean;
  icon: string;
  label: string;
};

function TabIcon({ focused, icon, label }: TabIconProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <View style={styles.tabItem}>
      <Text style={{ fontSize: 24 }}>{icon}</Text>
      <Text
        style={[
          styles.tabLabel,
          { color: focused ? Colors.primary : colors.tabIconDefault },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface + "e6",
          borderTopColor: colors.border,
          height: ComponentSize.tabBarHeight,
          paddingTop: Spacing.sm,
          paddingBottom: Spacing.md,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "ホーム",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="🏠" label="ホーム" />
          ),
        }}
      />
      <Tabs.Screen
        name="standings"
        options={{
          title: "順位表",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="📊" label="順位表" />
          ),
        }}
      />
      <Tabs.Screen
        name="news"
        options={{
          title: "ニュース",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="📰" label="ニュース" />
          ),
        }}
      />
      <Tabs.Screen
        name="myteam"
        options={{
          title: "マイチーム",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="👤" label="マイチーム" />
          ),
        }}
      />
      {/* Hidden tabs */}
      <Tabs.Screen
        name="games"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  tabLabel: {
    fontSize: FontSize.xs,
    fontWeight: "500",
  },
});
