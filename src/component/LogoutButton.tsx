import { Alert } from "react-native";
import { strings } from "../screens/strings";

// Ask first, so a mis-tap doesn't log the user out. Used by the menu and the icon rail.
export const confirmLogout = (logout: () => void) =>
  Alert.alert(strings.logout.confirmTitle, strings.logout.confirmMessage, [
    { text: strings.common.cancel, style: "cancel" },
    { text: strings.common.logOut, style: "destructive", onPress: logout },
  ]);
