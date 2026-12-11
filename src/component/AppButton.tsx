import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  title: string; // text on the button
  onPress: () => void; // runs when the button is tapped
  color?: string; // background color
};

// Dark text on the bright green button, white text on the others.
const textColorFor = (background: string) =>
  background === colors.primary ? colors.onPrimary : colors.text;

const AppButton = ({ title, onPress, color = colors.primary }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      // `pressed` is true while the finger is down: dim the button as feedback
      style={({ pressed }) => [styles.button, { backgroundColor: color }, pressed && styles.pressed]}
    >
      <Text
        style={[styles.title, { color: textColorFor(color) }]}
        numberOfLines={1}
        adjustsFontSizeToFit // shrinks a long title a little instead of wrapping onto two lines
        minimumFontScale={0.8}
      >
        {title}
      </Text>
    </Pressable>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.75,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
  },
});
