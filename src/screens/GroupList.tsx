// 1. external packages
import { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
// 2. components
import AppButton from "../component/AppButton";
import Avatar from "../component/Avatar";
import Card from "../component/Card";
import GroupIconTile from "../component/GroupIconTile";
import Screen from "../component/Screen";
import StatusBadge from "../component/StatusBadge";
import Loading from "../component/Loading";
import { useFocusData } from "../hooks/useFocusData";
// 3. data, types, styles, texts
import { getGroupsForUser, type GroupSummary } from "../data/groups";
import type { Group, User } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "./strings";
// 4. screens
import CreateGroup from "./CreateGroup";
import AppModal from "../component/AppModal";
import EmptyText from "../component/EmptyText";

type Props = { user: User };

const MAX_FACES = 3; // round faces shown on a card before "+2"

// The pill on a card: overdue (red) beats on loan (yellow) beats nothing (grey).
const LoanBadge = ({ summary }: { summary: GroupSummary }) => {
  if (summary.overdue > 0) return <StatusBadge label={strings.groups.overdueCount(summary.overdue)} color={colors.destructive} />;
  if (summary.onLoan > 0) return <StatusBadge label={strings.groups.onLoanCount(summary.onLoan)} color={colors.warning} />;
  return <StatusBadge label={strings.groups.nothingOnLoan} color={colors.textSecondary} />;
};

// One group: picture, name, numbers, a few member faces and the loan pill. Tap to open it.
const GroupCard = ({ summary }: { summary: GroupSummary }) => {
  const { group, members, itemCount } = summary;
  const extra = members.length - MAX_FACES;

  return (
    <Pressable
      onPress={() => router.push(`/group/${group.id}`)}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card style={styles.card}>
        <View style={styles.cardTop}>
          <GroupIconTile icon={group.icon} />
          <View style={styles.cardText}>
            <Text style={styles.groupName} numberOfLines={1}>{group.name}</Text>
            <Text style={styles.info}>{strings.groups.cardInfo(members.length, itemCount)}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
        </View>

        <View style={styles.cardBottom}>
          {/* Overlapping faces: each one after the first is pulled 8px to the left */}
          <View style={styles.faces}>
            {members.slice(0, MAX_FACES).map((member, index) => (
              <View key={member.id} style={[styles.face, index > 0 && styles.faceOverlap]}>
                <Avatar user={member} size={28} />
              </View>
            ))}
            {extra > 0 && (
              <View style={[styles.face, styles.faceOverlap, styles.more]}>
                <Text style={styles.moreText}>+{extra}</Text>
              </View>
            )}
          </View>
          <LoanBadge summary={summary} />
        </View>
      </Card>
    </Pressable>
  );
};

const GroupList = ({ user }: Props) => {
  const [creating, setCreating] = useState(false); // is the New group pop-up open?

  // Count every time the page is shown, e.g. after a loan changed somewhere else.
  const { data: groups, error, reload } = useFocusData(useCallback(() => getGroupsForUser(user.id), [user.id]));

  // Close the pop-up and go straight to the new group's page
  const handleCreated = (group: Group) => {
    setCreating(false);
    reload();
    router.push(`/group/${group.id}`);
  };

  return (
    <Screen text={strings.groups.title} subtitle={strings.groups.subtitle}>
      {!groups ? (
        <Loading error={error} onRetry={reload} />
      ) : (
        <FlatList
          data={groups}
          keyExtractor={(g) => g.group.id}
          renderItem={({ item }) => <GroupCard summary={item} />}
          ListEmptyComponent={<EmptyText>{strings.groups.noGroups}</EmptyText>}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
        />
      )}
      <View style={styles.newButton}>
        <AppButton title={`+ ${strings.groups.newGroup}`} onPress={() => setCreating(true)} />
      </View>

      <AppModal visible={creating} onClose={() => setCreating(false)}>
        <CreateGroup user={user} onCreated={handleCreated} onClose={() => setCreating(false)} />
      </AppModal>
    </Screen>
  );
};

export default GroupList;

const styles = StyleSheet.create({
  list: {
    paddingTop: 16,
  },
  pressed: {
    opacity: 0.7,
  },
  card: {
    gap: 12,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardText: {
    flex: 1, // pushes › to the right; long names get "…"
  },
  groupName: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
  },
  info: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // faces left, pill right
  },
  faces: {
    flexDirection: "row",
  },
  // A dark ring around each face so overlapping faces stay separate
  face: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  faceOverlap: {
    marginLeft: -8,
  },
  more: {
    width: 32,
    height: 32,
    backgroundColor: colors.surfaceRaised,
    alignItems: "center",
    justifyContent: "center",
  },
  moreText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.textMuted,
  },
  newButton: {
    paddingTop: 12,
    paddingBottom: 8,
  },
});
