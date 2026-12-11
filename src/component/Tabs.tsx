import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type Props<T extends string> = {
  tabs: { value: T; label: string }[]; // e.g. [{ value: "members", label: "Members" }, …]
  selected: T; // the open tab
  onChange: (value: T) => void; // runs when another tab is tapped
};

// A row of tabs that switch what's shown below, e.g. "Members | Items".
// The open tab gets a lighter background.
const Tabs = <T extends string>({ tabs, selected, onChange }: Props<T>) => (
  <View style={styles.tabs} accessibilityRole="tablist">
    {tabs.map((t) => {
      const active = t.value === selected;
      return (
        <Pressable
          key={t.value}
          onPress={() => onChange(t.value)}
          accessibilityRole="tab"
          accessibilityState={{ selected: active }}
          style={[styles.tab, active && styles.tabActive]}
        >
          <Text style={[styles.text, active && styles.textActive]} numberOfLines={1}>
            {t.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

export default Tabs;

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1, // every tab gets the same width
    height: 38,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: {
    backgroundColor: colors.surfaceRaised,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textMuted,
  },
  textActive: {
    color: colors.text,
    fontWeight: "700",
  },
});
