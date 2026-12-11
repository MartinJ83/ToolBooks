import { ReactNode } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>; // extra styles, e.g. flexDirection: "row"
};

// The dark rounded box used for items, loans and loan requests.
const Card = ({ children, style }: Props) => <View style={[styles.card, style]}>{children}</View>;

export default Card;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
  },
});
