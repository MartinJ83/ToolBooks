// 1. external packages
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
// 2. components
import Avatar from "../component/Avatar";
import Chip from "../component/Chip";
import GroupItemRow from "../component/GroupItemRow";
import GroupIconTile from "../component/GroupIconTile";
import Screen from "../component/Screen";
import Loading from "../component/Loading";
import { useFocusData } from "../hooks/useFocusData";
import StatusBadge from "../component/StatusBadge";
import AppModal from "../component/AppModal";
import Tabs from "../component/Tabs";
// 3. data, types, styles, texts
import {
  getGroupById,
  getGroupItems,
  getGroupMembers,
  isGroupAdmin,
  type GroupItemEntry,
  type MemberEntry,
} from "../data/groups";
import { hasPendingRequest } from "../data/loanRequests";
import { CATEGORIES, type Category, type User } from "../types/user";
import { colors, withOpacity } from "../theme/colors";
import { strings } from "./strings";
// 4. screens
import AddMembers from "./AddMembers";
import AskToBorrow from "./AskToBorrow";

type Props = {
  groupId: string;
  me: User; // the logged-in user, shown as "You"
};

type Tab = "members" | "items";

// One number box at the top, e.g. "23 Items"
const Stat = ({ value, label, color = colors.text }: { value: number; label: string; color?: string }) => (
  <View style={styles.stat}>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const MemberRow = ({ entry, isMe }: { entry: MemberEntry; isMe: boolean }) => (
  <View style={styles.row}>
    <Avatar user={entry.user} />
    <View style={styles.rowText}>
      <Text style={styles.rowTitle} numberOfLines={1}>{isMe ? strings.groups.you : entry.user.name}</Text>
      {entry.overdue > 0 ? (
        <Text style={[styles.rowSub, styles.overdueText]}>{strings.groups.overdueCount(entry.overdue)}</Text>
      ) : (
        <Text style={styles.rowSub}>{strings.groups.memberInfo(entry.itemCount, entry.lentOut)}</Text>
      )}
    </View>
    {entry.role === "admin" && <StatusBadge label={strings.groups.admin} color={colors.primary} />}
  </View>
);

const GroupDetails = ({ groupId, me }: Props) => {
  const [tab, setTab] = useState<Tab>("members");
  const [categories, setCategories] = useState<Category[]>(CATEGORIES.map((c) => c.value));
  const [adding, setAdding] = useState(false); // is the Add members pop-up open?
  const [asking, setAsking] = useState<GroupItemEntry | null>(null); // the item in the Ask to borrow pop-up
  // Everything the page shows, read together so the numbers always match the lists
  const read = useCallback(
    () => ({ summary: getGroupById(groupId), members: getGroupMembers(groupId), items: getGroupItems(groupId) }),
    [groupId]
  );
  // Read when the page is shown again, and when another group is opened on the same page
  const { data, error, reload: refresh } = useFocusData(read);

  if (!data) {
    return (
      <Screen text={strings.groups.title}>
        <Loading error={error} onRetry={refresh} />
      </Screen>
    );
  }

  const { summary, members, items } = data;
  if (!summary) {
    return (
      <Screen text={strings.groups.title}>
        <Text style={styles.empty}>{strings.groups.notFound}</Text>
      </Screen>
    );
  }

  const { group, creator } = summary;
  const toggleCategory = (c: Category) =>
    setCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  const shownItems = items.filter((i) => categories.includes(i.item.category));

  return (
    <Screen text={group.name} subtitle={strings.groups.startedBy(creator?.name ?? "—", group.createdAt)}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* The group's picture and its numbers */}
        <View style={styles.stats}>
          <GroupIconTile icon={group.icon} size={56} />
          <Stat value={summary.members.length} label={strings.groups.members} />
          <Stat value={summary.itemCount} label={strings.groups.items} />
          <Stat value={summary.onLoan} label={strings.groups.onLoan} color={summary.onLoan > 0 ? colors.warning : colors.text} />
          <Stat value={summary.overdue} label={strings.groups.overdue} color={summary.overdue > 0 ? colors.destructive : colors.text} />
        </View>

        {/* Members | Items switch */}
        <Tabs
          tabs={[
            { value: "members", label: strings.groups.members },
            { value: "items", label: strings.groups.items },
          ]}
          selected={tab}
          onChange={setTab}
        />

        {tab === "members" ? (
          <>
            <View style={styles.box}>
              {members.map((m, index) => (
                <View key={m.user.id} style={index > 0 && styles.divider}>
                  <MemberRow entry={m} isMe={m.user.id === me.id} />
                </View>
              ))}
            </View>
            {/* Only admins can add people */}
            {isGroupAdmin(group.id, me.id) && (
              <Pressable
                onPress={() => setAdding(true)}
                style={({ pressed }) => [styles.addMember, pressed && styles.pressed]}
              >
                <Ionicons name="add" size={20} color={colors.link} />
                <Text style={styles.addMemberText}>{strings.groups.addMember}</Text>
              </Pressable>
            )}
          </>
        ) : (
          <>
            <View style={styles.chips}>
              {CATEGORIES.map((c) => (
                <Chip
                  key={c.value}
                  label={c.label}
                  selected={categories.includes(c.value)}
                  onPress={() => toggleCategory(c.value)}
                />
              ))}
            </View>
            {shownItems.map((entry) => (
              <GroupItemRow
                key={entry.item.id}
                entry={entry}
                meId={me.id}
                requested={hasPendingRequest(entry.item.id, me.id)}
                // Your own items can't be borrowed by yourself
                onPress={entry.item.ownerId === me.id ? undefined : () => setAsking(entry)}
              />
            ))}
            {shownItems.length === 0 && (
              <Text style={styles.empty}>
                {items.length === 0 ? strings.groups.noItems : strings.groups.noItemsInFilter}
              </Text>
            )}
          </>
        )}
      </ScrollView>

      <AppModal visible={adding} onClose={() => setAdding(false)}>
        <AddMembers
          groupId={group.id}
          onAdded={() => {
            setAdding(false);
            refresh();
          }}
          onClose={() => setAdding(false)}
        />
      </AppModal>

      <AppModal visible={!!asking} onClose={() => setAsking(null)}>
        {asking && (
          <AskToBorrow
            entry={asking}
            me={me}
            onSent={() => {
              setAsking(null);
              refresh();
            }}
            onClose={() => setAsking(null)}
          />
        )}
      </AppModal>
    </Screen>
  );
};

export default GroupDetails;

const styles = StyleSheet.create({
  content: {
    gap: 14,
    paddingTop: 16,
    paddingBottom: 24,
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  stat: {
    flex: 1, // the four boxes share the space next to the picture
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingVertical: 8,
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 1,
  },
  box: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: "hidden",
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  rowText: {
    flex: 1, // pushes the badge to the right; long text gets "…"
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
  },
  rowSub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  overdueText: {
    color: colors.error,
  },
  addMember: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.primary,
    backgroundColor: withOpacity(colors.primary, 0.08),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  addMemberText: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.link,
  },
  pressed: {
    opacity: 0.6,
  },
  chips: {
    flexDirection: "row",
    gap: 8,
  },
  empty: {
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 24,
  },
});
