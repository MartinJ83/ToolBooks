import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Avatar from "./Avatar";
import type { User } from "../types/user";
import { colors } from "../theme/colors";

type Props = {
  people: User[]; // who can be chosen
  selectedIds: string[]; // who is ticked
  onChange: (ids: string[]) => void; // runs with the new list after a tap
};

// A list of people with a tick box each. Tap a row to tick or untick that person.
const MemberPicker = ({ people, selectedIds, onChange }: Props) => {
  const toggle = (id: string) =>
    onChange(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);

  return (
    <View style={styles.list}>
      {people.map((person, index) => {
        const checked = selectedIds.includes(person.id);
        return (
          <Pressable
            key={person.id}
            onPress={() => toggle(person.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked }}
            style={({ pressed }) => [styles.row, index > 0 && styles.divider, pressed && styles.pressed]}
          >
            <Avatar user={person} size={36} />
            <Text style={styles.name} numberOfLines={1}>{person.name}</Text>
            <Ionicons
              name={checked ? "checkbox" : "square-outline"}
              size={24}
              color={checked ? colors.primary : colors.textMuted}
            />
          </Pressable>
        );
      })}
    </View>
  );
};

export default MemberPicker;

const styles = StyleSheet.create({
  list: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  pressed: {
    backgroundColor: colors.surfaceRaised,
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
});
