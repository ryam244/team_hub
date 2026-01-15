import { Text, TextProps, StyleSheet, useColorScheme } from "react-native";
import { Colors, FontSize, FontWeight } from "../../constants";

type ThemedTextProps = TextProps & {
  variant?: "primary" | "secondary" | "muted" | "accent";
  size?: keyof typeof FontSize;
  weight?: keyof typeof FontWeight;
};

export function ThemedText({
  style,
  variant = "primary",
  size = "md",
  weight = "normal",
  ...props
}: ThemedTextProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const color =
    variant === "accent"
      ? Colors.primary
      : variant === "muted"
        ? colors.textSecondary
        : variant === "secondary"
          ? colors.textSecondary
          : colors.text;

  return (
    <Text
      style={[
        {
          color,
          fontSize: FontSize[size],
          fontWeight: FontWeight[weight],
        },
        style,
      ]}
      {...props}
    />
  );
}
