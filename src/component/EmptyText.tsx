import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import { colors } from "../theme/colors";

// Grey, centred text shown when a list is empty.
const EmptyText = ({ children }: { children: ReactNode }) => (
  <Text style={styles.empty}>{children}</Text>
);

export default EmptyText;

const styles = StyleSheet.create({
  empty: {
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 40,
    lineHeight: 21,
  },
});