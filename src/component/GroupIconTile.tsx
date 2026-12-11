import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { GroupIcon } from "../types/user";
import { colors, withOpacity } from "../theme/colors";

// Each group picture has its own colour, so groups are easy to tell apart.
export const GROUP_ICON_COLORS: Record<GroupIcon, string> = {
  home: colors.link,
  heart: colors.warning,
  bicycle: "#8DB4FF",
  briefcase: "#E7A6FF",
  football: "#FF8A8E",
  school: "#7FD6E0",
};

type Props = {
  icon: GroupIcon;
  size?: number; // width and height in px, default 48
};

// The group's picture: an icon on a soft square of the same colour.
const GroupIconTile = ({ icon, size = 48 }: Props) => {
  const color = GROUP_ICON_COLORS[icon];
  return (
    <View
      style={[
        styles.tile,
        { width: size, height: size, borderRadius: size * 0.3, backgroundColor: withOpacity(color, 0.18) },
      ]}
    >
      <Ionicons name={icon} size={size * 0.5} color={color} />
    </View>
  );
};

export default GroupIconTile;

const styles = StyleSheet.create({
  tile: {
    alignItems: "center",
    justifyContent: "center",
  },
});
