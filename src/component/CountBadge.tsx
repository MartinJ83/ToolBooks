import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  count: number; // the number shown; the badge is hidden at 0
  style?: StyleProp<ViewStyle>; // extra style, e.g. a position on top of an icon
};

// Small red pill with a number, e.g. how many loan requests are waiting.
const CountBadge = ({ count, style }: Props) => {
  if (count <= 0) return null;

  return (
    <View style={[styles.badge, style]}>
      <Text style={styles.text}>{count}</Text>
    </View>
  );
};

export default CountBadge;

const styles = StyleSheet.create({
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 6,
    backgroundColor: colors.destructive,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "bold",
  },
});