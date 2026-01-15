import { View, ViewProps, useColorScheme } from "react-native";
import { Colors } from "../../constants";

type ThemedViewProps = ViewProps & {
  variant?: "background" | "surface" | "transparent";
};

export function ThemedView({
  style,
  variant = "background",
  ...props
}: ThemedViewProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const backgroundColor =
    variant === "transparent"
      ? "transparent"
      : variant === "surface"
        ? colors.surface
        : colors.background;

  return <View style={[{ backgroundColor }, style]} {...props} />;
}
