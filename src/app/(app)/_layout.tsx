import {
  Drawer,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
  type DrawerContentComponentProps,
} from "expo-router/drawer";
import { useAuth } from "../../context/AuthContext";
import { colors, withOpacity } from "../../theme/colors";
import { Image, Pressable, StyleSheet, Text, View, type ColorValue } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import HelpButton from "../../component/HelpButton";
import { confirmLogout } from "../../component/LogoutButton";
import { getPendingRequestCount } from "../../data/loanRequests";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { strings } from "../../screens/strings";
import CountBadge from "../../component/CountBadge";

// The menu: logo and the logged-in user at the top, the pages, and Log out pinned to the bottom.
const DrawerMenu = (props: DrawerContentComponentProps) => {
  const { logout, user } = useAuth();
  const insets = useSafeAreaInsets();
  const handleLogout = () => confirmLogout(logout);

  return (
    <View style={styles.menu}>
      <DrawerContentScrollView {...props}>
        {/* Logo text in the logo's two colours */}
        <Text style={styles.logo}>
          <Text style={{ color: colors.primary }}>{strings.categories.tool}</Text>
          <Text style={{ color: colors.destructive }}>{strings.categories.book}</Text>
        </Text>

        {/* Who is logged in */}
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            {user?.avatarUri ? (
              <Image source={{ uri: user.avatarUri }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarInitial}>{user?.name.charAt(0)}</Text>
            )}
          </View>
          <View style={styles.userText}>
            <Text style={styles.userName} numberOfLines={1}>{user?.name}</Text>
            <Text style={styles.userEmail} numberOfLines={1}>{user?.email}</Text>
          </View>
        </View>

        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        <DrawerItem
          label={strings.common.logOut}
          onPress={handleLogout}
          labelStyle={[styles.itemLabel, { color: colors.destructive }]}
          style={styles.item}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  menu: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  logo: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginHorizontal: 20,
    marginTop: 8,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: withOpacity(colors.primary, 0.18),
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.primary,
  },
  userText: {
    flex: 1, // lets long names/emails shrink and get "…" instead of pushing off screen
  },
  userName: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  userEmail: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  item: {
    borderRadius: 12,
  },
  itemLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  back: {
    marginLeft: 12,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

});

// "Loan Requests" menu label with a red badge counting pending requests (hidden when 0).
// Re-calculated every time the menu is drawn, e.g. when it opens.
const LoanRequestsLabel = ({ color }: { color: ColorValue }) => {
  const { user } = useAuth();
  const pending = user ? getPendingRequestCount(user.id) : 0;

  return (
    <View style={styles.labelRow}>
   <Text style={[styles.itemLabel, { color }]}>{strings.common.loanRequests}</Text>
  <CountBadge count={pending} />
        </View>


  );
};

export default function AppLayout() {
  return (
    <Drawer
      drawerContent={(props) => <DrawerMenu {...props} />}
      backBehavior="history" // Android back button goes to the previous page, not always Home
      screenOptions={{
        // Header: same colour as the page and no line under it, so it blends in.
        // No title text: every page shows its own big title right below the ☰.
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
        headerTintColor: colors.text, // ☰ icon
        headerTitle: "",
        headerRight: () => <HelpButton />, // ? with tips for the open page
        sceneStyle: { backgroundColor: colors.background }, // dark green behind each page while it opens
        // Menu
        drawerStyle: { backgroundColor: colors.surface },
        drawerActiveTintColor: colors.primary,
        drawerActiveBackgroundColor: withOpacity(colors.primary, 0.14),
        drawerInactiveTintColor: colors.text,
        drawerItemStyle: styles.item,
        drawerLabelStyle: styles.itemLabel,
        overlayColor: colors.overlayOut, // darkens the page behind the open menu
      }}
    >
      <Drawer.Screen name="index" options={{ drawerLabel: strings.common.home, title: strings.common.home }} />
      <Drawer.Screen name="items" options={{ drawerLabel: strings.common.myItems, title: strings.common.myItems }} />
      <Drawer.Screen name="add-item" options={{ drawerLabel: strings.common.addItems, title: strings.common.addItems }} />
      <Drawer.Screen name="edit-item" options={{ drawerLabel: strings.editItem.title, title: strings.editItem.title }} />
      <Drawer.Screen name="loans" options={{ drawerLabel: strings.loans.title, title: strings.loans.title }} />
      <Drawer.Screen
        name="loan-requests"
        options={{
          drawerLabel: ({ color }) => <LoanRequestsLabel color={color} />,
          title: strings.common.loanRequests,
        }}
      />
      <Drawer.Screen name="groups" options={{ drawerLabel: strings.groups.title, title: strings.groups.title }} />
      <Drawer.Screen name="group-items" options={{ drawerLabel: strings.groupItems.title, title: strings.groupItems.title }} />
      <Drawer.Screen name="profile" options={{ drawerLabel: strings.profile.title, title: strings.profile.title }} />
      {/* One group's page: opened from Groups, so hidden from the menu, with a back arrow instead of ☰ */}
      <Drawer.Screen
        name="group/[id]"
        options={{
          title: strings.groups.title,
          drawerItemStyle: { display: "none" },
          headerLeft: () => (
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : router.navigate("/groups"))}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={strings.common.back}
              style={styles.back}
            >
              <Ionicons name="chevron-back" size={26} color={colors.text} />
            </Pressable>
          ),
        }}
      />
    </Drawer>
  );
}
