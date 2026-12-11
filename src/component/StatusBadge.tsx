import { StyleSheet, Text, View } from "react-native";
import { withOpacity } from "../theme/colors";

type Props = {
  label: string;
  color: string; // "#RRGGBB"; text in this colour on a soft background of the same colour
};

// Small pill such as "Pending", "Overdue" or "Returned".
const StatusBadge = ({ label, color }: Props) => (
  <View style={[styles.badge, { backgroundColor: withOpacity(color, 0.16) }]}>
    <Text style={[styles.text, { color }]}>{label}</Text>
  </View>
);

export default StatusBadge;

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999, // fully rounded ends
  },
  text: {
    fontSize: 12,
    fontWeight: "700",
  },
});
