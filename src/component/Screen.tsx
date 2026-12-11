import { ReactNode, useContext } from "react";
import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { HeaderShownContext } from "expo-router/react-navigation";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";
import ScreenBackground from "./ScreenBackground";
import { colors } from "../theme/colors";
import AppButton from "./AppButton";
import MenuRail from "./MenuRail";
import { strings } from "../screens/strings";

type Props = {
  children: ReactNode;
  text: string; // big title at the top of the page
  subtitle?: string; // optional smaller line under the title
  onClose?: () => void; // if set, a Close button is shown
  brand?: boolean; // show the ToolBooks logo clearly in the background (login pages)
  style?: StyleProp<ViewStyle>;
};

const Screen = ({ children, text, subtitle, onClose, brand, style }: Props) => {
  // Under the drawer's header, the header already covers the status bar, so skip the top
  // safe-area space (otherwise there's an empty gap). Pop-ups (<Modal>, the ones with a Close
  // button) cover the header, so they still need it.
  const headerShown = useContext(HeaderShownContext);
  const isMenuPage = headerShown && !onClose; // a page from the drawer menu, not a pop-up or the login page
  // On menu pages the rail sits on the left and handles the left/bottom safe area itself.
  const edges: Edge[] = isMenuPage ? ["right", "bottom"] : ["top", "left", "right", "bottom"];

  return (
    <ScreenBackground brand={brand}>
      <View style={styles.row}>
        {/* Icons for every menu page, visible while the menu is closed */}
        {isMenuPage && <MenuRail />}
        <SafeAreaView style={[styles.container, isMenuPage && styles.besideRail, style]} edges={edges}>
          <Text style={styles.title}>{text}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          <View style={styles.content}>{children}</View>
          {onClose && (
            <View style={styles.close}>
              <AppButton title={strings.common.close} onPress={onClose} color={colors.secondary} />
            </View>
          )}
        </SafeAreaView>
      </View>
    </ScreenBackground>
  );
};

export default Screen;

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: "row", // rail | page content
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  besideRail: {
    paddingLeft: 16, // a little less space on the left, the rail already separates it from the edge
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  close: {
    paddingTop: 12,
    paddingBottom: 8,
  },
});
