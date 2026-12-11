import { useCallback, useState } from "react";
import { View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import LoginSplash from "../component/LoginSplash";
import Tutorial from "../component/Tutorial";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { hasSeenTutorial, markTutorialSeen } from "../data/tutorial";
import { colors } from "../theme/colors";

const RootNavigator = () => {
  const { user } = useAuth();
  const [splash, setSplash] = useState(false); // is the logo splash showing?
  const [tutorial, setTutorial] = useState(false); // is the first-time tour showing?
  const [lastUserId, setLastUserId] = useState(user?.id);

  // Someone just logged in (no user → user): show the splash.
  // Checked while drawing (React's recommended way to react to a changed value without an effect).
  if (user?.id !== lastUserId) {
    setLastUserId(user?.id);
    if (user) setSplash(true);
  }

  // When the splash is gone: first login for this user? Then show the tour.
  const hideSplash = useCallback(() => {
    setSplash(false);
    if (user && !hasSeenTutorial(user.id)) setTutorial(true);
  }, [user]);

  const finishTutorial = () => {
    if (user) markTutorialSeen(user.id); // never again for this user
    setTutorial(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background }, // dark green behind pages, never white
        }}
      >
        <Stack.Protected guard={!user}>
          <Stack.Screen name="login" />
        </Stack.Protected>
        <Stack.Protected guard={!!user}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>
      </Stack>
      {splash && <LoginSplash onDone={hideSplash} />}
      <Tutorial visible={tutorial} onDone={finishTutorial} />
    </View>
  );
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
      <StatusBar style="light" />
    </AuthProvider>
  );
}
