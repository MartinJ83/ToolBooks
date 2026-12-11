import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import StatusBadge from "./StatusBadge";
import type { GroupItemEntry, GroupItemStatus } from "../data/groups";
import { firstName, type Category } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "../screens/strings";

const STATUS_COLORS: Record<GroupItemStatus, string> = {
  available: colors.primary,
  onLoan: colors.warning,
  overdue: colors.destructive,
};

const CATEGORY_EMOJI: Record<Category, string> = {
  book: strings.emoji.books,
  tool: strings.emoji.wrench,
  clothes: strings.emoji.tShirt,
};

type Props = {
  entry: GroupItemEntry;
  meId: string; // the logged-in user, shown as "You"
  groupNames?: string; // optional extra line, e.g. "Neighbours · Family"
  requested?: boolean; // you've asked to borrow it and wait for an answer
  onPress?: () => void; // if set, the row can be tapped, e.g. to ask to borrow it
};

// One item in a group list: photo (or category emoji), name, owner and a status pill.
const GroupItemRow = ({ entry, meId, groupNames, requested, onPress }: Props) => {
  const { item, owner, status, borrower } = entry;
  const ownerName = owner?.id === meId ? strings.groups.you : owner?.name ?? "";
  const borrowerName = borrower?.id === meId ? strings.groups.you : borrower ? firstName(borrower.name) : "";
  const label =
    status === "overdue"
      ? strings.groups.overdue
      : status === "onLoan"
        ? strings.groups.lentTo(borrowerName)
        : strings.groups.available;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress} // your own items can't be tapped
      accessibilityRole={onPress ? "button" : undefined}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {item.imageUrls.length > 0 ? (
        <Image source={{ uri: item.imageUrls[0] }} style={styles.thumb} />
      ) : (
        <View style={[styles.thumb, styles.thumbEmpty]}>
          <Text style={styles.thumbEmoji}>{CATEGORY_EMOJI[item.category]}</Text>
        </View>
      )}
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.sub} numberOfLines={1}>{ownerName}</Text>
        {groupNames && <Text style={styles.groups} numberOfLines={1}>{groupNames}</Text>}
      </View>
      {/* "Requested" replaces "Available" while you wait for the owner's answer */}
      {requested && status === "available" ? (
        <StatusBadge label={strings.borrow.requested} color={colors.warning} />
      ) : (
        <StatusBadge label={label} color={STATUS_COLORS[status]} />
      )}
    </Pressable>
  );
};

export default GroupItemRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: 10,
  },
  pressed: {
    opacity: 0.7,
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  thumbEmpty: {
    backgroundColor: colors.surfaceRaised,
    alignItems: "center",
    justifyContent: "center",
  },
  thumbEmoji: {
    fontSize: 20,
  },
  text: {
    flex: 1, // pushes the pill to the right; long text gets "…"
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  sub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  groups: {
    fontSize: 12,
    color: colors.link,
    marginTop: 1,
  },
});
