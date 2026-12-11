import { Pressable, StyleSheet, Text } from "react-native";
import { colors, withOpacity } from "../theme/colors";

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

// A rounded filter button: green outline and text when selected, grey when not.
const Chip = ({ label, selected, onPress }: Props) => (
  <Pressable
    onPress={onPress}
    hitSlop={4}
    style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && styles.pressed]}
  >
    <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
  </Pressable>
);

export default Chip;

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: withOpacity(colors.primary, 0.14),
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textMuted,
  },
  labelSelected: {
    color: colors.primary,
  },
});
