import { Pressable, StyleSheet } from "react-native";
import React, { FC, ReactNode } from "react";
import { colors } from "../theme/colors";

interface SocialMediaProps {
  icon?: ReactNode;
  onPress?: () => void;
  size?: number; // width and height in px, default 44
  color?: string; // background colour, default a dark grey
}

const Circles: FC<SocialMediaProps> = ({ icon, onPress, size = 44, color = colors.surfaceRaised }) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress} // no onPress = just a picture, no press effect
      hitSlop={4}
      style={({ pressed }) => [
        styles.circle,
        // borderRadius = half the size keeps it a perfect circle
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        pressed && styles.pressed,
      ]}
    >
      {icon}
    </Pressable>
  );
};

export default Circles;

const styles = StyleSheet.create({
  circle: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden", // clips a photo inside to the round shape
  },
  pressed: {
    opacity: 0.7,
  },
});
