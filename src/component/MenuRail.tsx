import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, usePathname, type Href } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import { getPendingRequestCount } from "../data/loanRequests";
import { confirmLogout } from "./LogoutButton";
import { colors, withOpacity } from "../theme/colors";
import { strings } from "../screens/strings";
import CountBadge from "./CountBadge";

type IconName = keyof typeof Ionicons.glyphMap;

type RailItem = {
  href: Href;
  label: string; // read aloud by screen readers, since the rail only shows icons
  icon: IconName; // shown when the page is not open
  activeIcon: IconName; // filled version, shown on the open page
  activeFor?: string; // also highlighted on pages starting with this, e.g. "/group/" for one group's page
};

// Same pages, in the same order, as the drawer menu.
const RAIL_ITEMS: RailItem[] = [
  { href: "/", label: strings.common.home, icon: "home-outline", activeIcon: "home" },
  { href: "/items", label: strings.common.myItems, icon: "cube-outline", activeIcon: "cube" },
  { href: "/add-item", label: strings.common.title, icon: "add-circle-outline", activeIcon: "add-circle" },
  { href: "/edit-item", label: strings.editItem.title, icon: "create-outline", activeIcon: "create" }, // pencil on paper
  { href: "/loans", label: strings.loans.title, icon: "swap-horizontal-outline", activeIcon: "swap-horizontal" },
  { href: "/loan-requests", label: strings.common.loanRequests, icon: "hand-right-outline", activeIcon: "hand-right" }, // a hand asking to borrow
  { href: "/groups", label: strings.groups.title, icon: "people-outline", activeIcon: "people", activeFor: "/group/" },
  { href: "/group-items", label: strings.groupItems.title, icon: "albums-outline", activeIcon: "albums" },
  { href: "/profile", label: strings.profile.title, icon: "person-outline", activeIcon: "person" },
];

// Narrow strip of icons on the left of every menu page, so you can switch page
// (or log out) without opening the menu. The open page's icon is highlighted.
const MenuRail = () => {
  const { user, logout } = useAuth();
  const pathname = usePathname(); // e.g. "/loans"
  const insets = useSafeAreaInsets();
  // Counted on every redraw, so it updates right after approving/declining a request.
  const pending = user ? getPendingRequestCount(user.id) : 0;

  return (
    <View style={[styles.rail, { paddingLeft: insets.left, paddingBottom: insets.bottom + 12 }]}>
      <View style={styles.items}>
        {RAIL_ITEMS.map((item) => {
          const active = pathname === item.href || (!!item.activeFor && pathname.startsWith(item.activeFor));
          return (
            <Pressable
              key={item.label}
              onPress={() => router.navigate(item.href)}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [styles.button, active && styles.active, pressed && styles.pressed]}
            >
              <Ionicons
                name={active ? item.activeIcon : item.icon}
                size={24}
                color={active ? colors.primary : colors.textMuted}
              />
              {/* Red count on Loan Requests while requests wait for an answer */}
              {item.href === "/loan-requests" && <CountBadge count={pending} style={styles.badgePosition} />}
            </Pressable>
          );
        })}
      </View>

      {/* Log out pinned to the bottom of the rail */}
      <Pressable
        onPress={() => confirmLogout(logout)}
        accessibilityRole="button"
        accessibilityLabel={strings.common.logOut}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Ionicons name="log-out-outline" size={24} color={colors.destructive} />
      </Pressable>
    </View>
  );
};

export default MenuRail;

const styles = StyleSheet.create({
  rail: {
    width: 64,
    alignItems: "center",
    justifyContent: "space-between", // pages at the top, Log out at the bottom
    paddingTop: 12,
    backgroundColor: withOpacity(colors.surface, 0.7),
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: colors.border,
  },
  items: {
    gap: 8,
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  active: {
    backgroundColor: withOpacity(colors.primary, 0.14), // same highlight as the open drawer item
  },
  pressed: {
    opacity: 0.6,
  },
  badgePosition: {
    position: "absolute", // sits on the icon's top-right corner
    top: 4,
    right: 4,
  },
});
