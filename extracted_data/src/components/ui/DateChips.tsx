import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { Colors, Spacing, BorderRadius, FontSize, ComponentSize, Shadow } from "../../constants";

type DateChip = {
  date: Date;
  label: string;
  isToday?: boolean;
};

type DateChipsProps = {
  dates: DateChip[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
};

function formatDateLabel(date: Date, isToday: boolean): string {
  if (isToday) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `今日 ${month}/${day}`;
  }

  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = ["日", "月", "火", "水", "木", "金", "土"][date.getDay()];
  return `${month}/${day}(${weekday})`;
}

export function DateChips({ dates, selectedDate, onSelectDate }: DateChipsProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const isSameDay = (d1: Date, d2: Date) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {dates.map((item, index) => {
        const isSelected = isSameDay(item.date, selectedDate);
        const label = formatDateLabel(item.date, item.isToday ?? false);

        return (
          <Pressable
            key={index}
            style={[
              styles.chip,
              isSelected
                ? [styles.chipSelected, Shadow.lg]
                : { backgroundColor: colorScheme === "dark" ? "#374151" : "#f3f4f6" },
            ]}
            onPress={() => onSelectDate(item.date)}
          >
            <Text
              style={[
                styles.chipText,
                isSelected
                  ? styles.chipTextSelected
                  : { color: colorScheme === "dark" ? "#9ca3af" : "#6b7280" },
                item.isToday && isSelected && styles.chipTextToday,
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export function generateDateRange(centerDate: Date, range: number = 2): DateChip[] {
  const dates: DateChip[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = -range; i <= range; i++) {
    const date = new Date(centerDate);
    date.setDate(date.getDate() + i);
    date.setHours(0, 0, 0, 0);

    const isToday =
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate();

    dates.push({
      date,
      label: "",
      isToday,
    });
  }

  return dates;
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  chip: {
    height: ComponentSize.chipHeight,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOpacity: 0.3,
  },
  chipText: {
    fontSize: FontSize.xs,
    fontWeight: "500",
  },
  chipTextSelected: {
    color: "#fff",
    fontWeight: "700",
  },
  chipTextToday: {
    fontSize: FontSize.sm,
  },
});
