import type { ComponentProps } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

type Props = {
  title: string;
  icon: ComponentProps<typeof Ionicons>["name"]; // e.g. "logo-facebook"
  color: string; // the brand's colour
  onPress: () => void;
  busy?: boolean; // shows a small spinner and ignores taps
};

// A full-width "Continue with …" button in a brand colour, with the brand's logo.
const SocialButton = ({ title, icon, color, onPress, busy = false }: Props) => (
  <Pressable
    onPress={onPress}
    disabled={busy}
    accessibilityRole="button"
    accessibilityState={{ busy }}
    style={({ pressed }) => [styles.button, { backgroundColor: color }, (pressed || busy) && styles.dim]}
  >
    {busy ? <ActivityIndicator color={colors.text} /> : <Ionicons name={icon} size={22} color={colors.text} />}
    <Text style={styles.title} numberOfLines={1}>{title}</Text>
  </Pressable>
);

export default SocialButton;

const styles = StyleSheet.create({
  button: {
    height: 52, // same height as AppButton
    borderRadius: 12, // same as AppButton
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  dim: {
    opacity: 0.75,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
  },
});
