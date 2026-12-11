// 1. external packages
import { useCallback, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
// 2. components
import AppButton from "../component/AppButton";
import Card from "../component/Card";
import Screen from "../component/Screen";
import StatusBadge from "../component/StatusBadge";
import Loading from "../component/Loading";
import EmptyText from "../component/EmptyText";
import Tabs from "../component/Tabs";
import { useFocusData } from "../hooks/useFocusData";
// 3. data, types, styles, texts
import {
  approveRequest,
  cancelRequest,
  declineRequest,
  getIncomingRequests,
  getSentRequests,
  type IncomingRequest,
  type SentRequest,
} from "../data/loanRequests";
import { LOAN_DAYS } from "../data/loans";
import type { LoanRequest, User } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "./strings";

type Props = { user: User };

type Tab = "incoming" | "sent";

const STATUS_COLORS: Record<LoanRequest["status"], string> = {
  pending: colors.warning,
  accepted: colors.primary,
  declined: colors.destructive,
};

type CardProps = IncomingRequest & {
  onApprove: () => void;
  onDecline: () => void;
};

const RequestCard = ({ request, item, requester, onApprove, onDecline }: CardProps) => (
  <Card>
    <View style={styles.cardHeader}>
      <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
      <StatusBadge label={strings.common.status[request.status]} color={STATUS_COLORS[request.status]} />
    </View>
    <Text style={styles.detail}>
      {strings.loanRequests.from(requester?.name ?? strings.loanRequests.unknownUser)}
    </Text>
    <Text style={styles.detail}>{strings.loanRequests.requestedAt(request.requestedAt)}</Text>
    {request.message && <Text style={styles.message}>“{request.message}”</Text>}

    {/* Only unanswered requests can be approved or declined */}
    {request.status === "pending" && (
      <View style={styles.buttons}>
        <View style={styles.button}>
          <AppButton title={strings.loanRequests.decline} onPress={onDecline} color={colors.secondary} />
        </View>
        <View style={styles.button}>
          <AppButton title={strings.loanRequests.approve} onPress={onApprove} color={colors.primary} />
        </View>
      </View>
    )}
  </Card>
);

type SentCardProps = SentRequest & { onCancel: () => void };

// A request you sent: the item, the owner, the answer so far, and Cancel while it's unanswered.
const SentCard = ({ request, item, owner, onCancel }: SentCardProps) => (
  <Card>
    <View style={styles.cardHeader}>
      <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
      <StatusBadge label={strings.common.status[request.status]} color={STATUS_COLORS[request.status]} />
    </View>
    <Text style={styles.detail}>{strings.loanRequests.to(owner?.name ?? strings.loanRequests.unknownUser)}</Text>
    <Text style={styles.detail}>{strings.loanRequests.requestedAt(request.requestedAt)}</Text>
    {request.message && <Text style={styles.message}>“{request.message}”</Text>}

    {request.status === "accepted" && <Text style={styles.hint}>{strings.loanRequests.acceptedHint}</Text>}
    {request.status === "pending" && (
      <View style={styles.fullButton}>
        <AppButton title={strings.loanRequests.cancelRequest} onPress={onCancel} color={colors.secondary} />
      </View>
    )}
  </Card>
);

const LoanRequestsItems = ({ user }: Props) => {
  const [tab, setTab] = useState<Tab>("incoming");

  // Read every time the page is shown, so new requests appear. refresh = re-read after a button
  const { data, error, reload: refresh } = useFocusData(
    useCallback(() => ({ incoming: getIncomingRequests(user.id), sent: getSentRequests(user.id) }), [user.id])
  );

  // Ask first, then change the request and redraw the list.
  const handleApprove = ({ request, item, requester }: IncomingRequest) => {
    const name = requester?.name ?? strings.loanRequests.unknownUser;
    Alert.alert(
      strings.loanRequests.approveTitle,
      strings.loanRequests.approveMessage(item.name, name, LOAN_DAYS),
      [
        { text: strings.loanRequests.cancel, style: "cancel" },
        {
          text: strings.loanRequests.approve,
          onPress: () => {
            if (!approveRequest(request.id)) {
              Alert.alert(strings.loanRequests.alreadyLentTitle, strings.loanRequests.alreadyLent(item.name));
            }
            refresh();
          },
        },
      ]
    );
  };

  const handleDecline = ({ request, item, requester }: IncomingRequest) => {
    const name = requester?.name ?? strings.loanRequests.unknownUser;
    Alert.alert(strings.loanRequests.declineTitle, strings.loanRequests.declineMessage(item.name, name), [
      { text: strings.loanRequests.cancel, style: "cancel" },
      {
        text: strings.loanRequests.decline,
        style: "destructive",
        onPress: () => {
          declineRequest(request.id);
          refresh();
        },
      },
    ]);
  };

  const handleCancel = ({ request, item }: SentRequest) => {
    Alert.alert(strings.loanRequests.cancelTitle, strings.loanRequests.cancelMessage(item.name), [
      { text: strings.loanRequests.keep, style: "cancel" },
      {
        text: strings.loanRequests.cancelRequest,
        style: "destructive",
        onPress: () => {
          cancelRequest(request.id, user.id);
          refresh();
        },
      },
    ]);
  };

  return (
    <Screen text={strings.common.loanRequests}>
      <View style={styles.tabs}>
        <Tabs
          tabs={[
            { value: "incoming", label: strings.loanRequests.incoming },
            { value: "sent", label: strings.loanRequests.sent },
          ]}
          selected={tab}
          onChange={setTab}
        />
      </View>

      {!data ? (
        <Loading error={error} onRetry={refresh} />
      ) : tab === "incoming" ? (
        // Requests for your things: Approve or Decline
        <FlatList
          showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
          data={data.incoming}
          keyExtractor={(r) => r.request.id}
          renderItem={({ item }) => (
            <RequestCard
              {...item}
              onApprove={() => handleApprove(item)}
              onDecline={() => handleDecline(item)}
            />
          )}
          ListEmptyComponent={<EmptyText>{strings.loanRequests.noRequests}</EmptyText>}
          contentContainerStyle={styles.list}
        />
      ) : (
        // Requests you sent: see the answer, or cancel
        <FlatList
          showsVerticalScrollIndicator={false}
          data={data.sent}
          keyExtractor={(r) => r.request.id}
          renderItem={({ item }) => <SentCard {...item} onCancel={() => handleCancel(item)} />}
          ListEmptyComponent={<EmptyText>{strings.loanRequests.noSent}</EmptyText>}
          contentContainerStyle={styles.list}
        />
      )}
    </Screen>
  );
};

export default LoanRequestsItems;

const styles = StyleSheet.create({
  tabs: {
    marginTop: 16,
  },
  list: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  itemName: {
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
  },
  detail: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 2,
  },
  // The borrower's message as a speech-bubble style box
  message: {
    fontSize: 14,
    fontStyle: "italic",
    color: colors.text,
    backgroundColor: colors.surfaceRaised,
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
    overflow: "hidden", // rounds the background on iOS
  },
  buttons: {
    flexDirection: "row", // Decline and Approve side by side
    gap: 10,
    marginTop: 12,
  },
  button: {
    flex: 1, // both buttons share the width equally
  },
  fullButton: {
    marginTop: 12,
  },
  // Green "Approved! You'll find it under Loans."
  hint: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
    marginTop: 10,
  },
});
