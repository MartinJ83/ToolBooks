import { useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router, type Href } from "expo-router";
import Screen from "../../component/Screen";
import Loading from "../../component/Loading";
import { useFocusData } from "../../hooks/useFocusData";
import { useAuth } from "../../context/AuthContext";
import { getItemsByOwner } from "../../data/items";
import { getPendingRequestCount } from "../../data/loanRequests";
import { getLoansForUser } from "../../data/loans";
import { colors, withOpacity } from "../../theme/colors";
import { strings } from "../../screens/strings";
import { firstName } from "../../types/user";

// Numbers shown on the home page, re-counted every time the page is shown.
const getStats = (userId: string) => {
  const { lentOut, borrowed } = getLoansForUser(userId);
  const notReturned = [...lentOut, ...borrowed].filter((l) => l.status !== "returned");
  return {
    items: getItemsByOwner(userId).length,
    loans: notReturned.length,
    overdue: notReturned.filter((l) => l.status === "overdue").length,
    pending: getPendingRequestCount(userId),
  };
};

type TileProps = {
  emoji: string;
  value?: number; // leave out for an action tile (just the label, e.g. "Add item")
  label: string;
  note?: string; // small coloured line, e.g. "1 overdue"
  color: string;
  href: Href;
};

// A tappable box with a big number; opens the matching page.
const Tile = ({ emoji, value, label, note, color, href }: TileProps) => (
  <Pressable
    onPress={() => router.navigate(href)}
    style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
  >
    <View style={[styles.tileIcon, { backgroundColor: withOpacity(color, 0.16) }]}>
      <Text style={styles.tileEmoji}>{emoji}</Text>
    </View>
    {value !== undefined ? (
      <>
        <Text style={styles.tileValue}>{value}</Text>
        <Text style={styles.tileLabel}>{label}</Text>
      </>
    ) : (
      <Text style={[styles.tileAction, { color }]}>{label}</Text>
    )}
    {note && <Text style={[styles.tileNote, { color }]}>{note}</Text>}
  </Pressable>
);

export default function HomePage() {
  const { user } = useAuth();
  // Counted every time Home is shown; the spinner shows until the first count is done
  const { data: stats, error, reload } = useFocusData(useCallback(() => (user ? getStats(user.id) : null), [user]));

  if (!user) return null;
 const greeting = `${strings.common.greeting(firstName(user.name))} ${strings.emoji.wavingHand}`;

  return (
    <Screen text={greeting} subtitle={strings.home.description}>
      {!stats ? (
        <Loading error={error} onRetry={reload} />
      ) : (
        <View style={styles.grid}>
          <Tile emoji={strings.emoji.package} value={stats.items} label={strings.common.myItems} color={colors.primary} href="/items" />
          <Tile
            emoji={strings.emoji.handshake}
            value={stats.loans}
            label={strings.home.activeLoans}
            note={stats.overdue > 0 ? `${stats.overdue} ${strings.home.overdue}` : undefined}
            color={stats.overdue > 0 ? colors.destructive : colors.link}
            href="/loans"
          />
          <Tile
            emoji={strings.emoji.mailbox}
            value={stats.pending}
            label={strings.home.status}
            note={stats.pending > 0 ? strings.home.answer : undefined}
            color={colors.warning}
            href="/loan-requests"
          />
          <Tile emoji={strings.emoji.plus} label={strings.common.addItems} color={colors.primary} href="/add-item" />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap", // two tiles per row, then wraps to the next line
    gap: 12,
    marginTop: 24,
  },
  tile: {
    width: "47%", // two per row with the gap in between
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 14,
    minHeight: 140,
  },
  pressed: {
    opacity: 0.8,
  },
  tileIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  tileEmoji: {
    fontSize: 20,
  },
  tileValue: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.text,
    marginTop: 12,
  },
  tileLabel: {
    fontSize: 14,
    color: colors.textMuted,
  },
  tileAction: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: "auto", // pushes the text to the bottom of the tile
  },
  tileNote: {
    fontSize: 12,
    fontWeight: "700",
    marginTop: 4,
  },
});
