// 1. external packages
import { useCallback, useState } from "react";
import { Alert, SectionList, Share, StyleSheet, Text, View } from "react-native";
// 2. components
import AppButton from "../component/AppButton";
import Card from "../component/Card";
import ContactButtons from "../component/ContactButtons";
import EmptyText from "../component/EmptyText";
import Tabs from "../component/Tabs";
import Screen from "../component/Screen";
import StatusBadge from "../component/StatusBadge";
import Loading from "../component/Loading";
import { useFocusData } from "../hooks/useFocusData";
// 3. data, types, styles, texts
import {
  extendedDueDate,
  extendLoan,
  getLoansForUser,
  markReturned,
  reportReturned,
  type LoanEntry,
  type LoanStatus,
} from "../data/loans";
import { firstName, type User } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "./strings";

type Props = { user: User };

type Direction = "lentOut" | "borrowed";

const TABS: LoanStatus[] = ["active", "overdue", "returned"];

const STATUS_COLORS: Record<LoanStatus, string> = {
  active: colors.primary,
  overdue: colors.destructive,
  returned: colors.textSecondary,
};

type CardProps = {
  entry: LoanEntry;
  direction: Direction;
  onChanged: () => void; // re-read the loans after a button changed one
};

const LoanCard = ({ entry, direction, onChanged }: CardProps) => {
  const { loan, item, otherPerson, status } = entry;
  const name = otherPerson?.name ?? strings.loans.unknownUser;
  const fName = firstName(name)
  const isOpen = !loan.returnedAt; // returned loans get no buttons
  const reported = !!loan.returnReportedAt; // the borrower says it's back

  // Each button asks first, then changes the loan and redraws the list.
  const handleMarkReturned = () =>
    Alert.alert(strings.loans.markReturnedTitle, strings.loans.markReturnedMessage(item.name, fName), [
      { text: strings.common.cancel, style: "cancel" },
      { text: strings.loans.markReturned, onPress: () => { markReturned(loan.id); onChanged(); } },
    ]);

  const handleExtend = () =>
    Alert.alert(strings.loans.extendTitle, strings.loans.extendMessage(fName, extendedDueDate(loan)), [
      { text: strings.common.cancel, style: "cancel" },
      { text: strings.loans.extend, onPress: () => { extendLoan(loan.id); onChanged(); } },
    ]);

  const handleReportReturned = () =>
    Alert.alert(strings.loans.reportReturnedTitle, strings.loans.reportReturnedMessage(fName), [
      { text: strings.common.cancel, style: "cancel" },
      { text: strings.loans.reportReturned, onPress: () => { reportReturned(loan.id); onChanged(); } },
    ]);

  // Opens the phone's share sheet (Messages, WhatsApp, Mail…) with a ready-made reminder
  const handleAskBack = () => {
    Share.share({ message: strings.loans.askBackMessage(fName, item.name) }).catch(() => {
      // closed or failed: nothing to do
    });
  };

  return (
    <Card>
      <View style={styles.cardHeader}>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        <StatusBadge label={strings.common.status[status]} color={STATUS_COLORS[status]} />
      </View>
      <Text style={styles.detail}>
        {direction === "lentOut" ? strings.loans.lentTo(name) : strings.loans.borrowedFrom(name)}
      </Text>
      <Text style={styles.detail}>{strings.loans.loanedAt(loan.loanedAt)}</Text>
      <Text style={[styles.detail, status === "overdue" && styles.overdue]}>
        {loan.returnedAt ? strings.loans.returnedAt(loan.returnedAt) : strings.loans.dueAt(loan.dueAt)}
      </Text>

      {/* Call, e-mail or find the other person, to agree on handing it over */}
      {isOpen && otherPerson && <ContactButtons person={otherPerson} />}

      {/* Things you lent out: you decide when it's back, or give more time */}
      {isOpen && direction === "lentOut" && (
        <>
          {reported && <Text style={styles.note}>{strings.loans.returnReportedByBorrower(name)}</Text>}
          <View style={styles.fullButton}>
            <AppButton title={strings.loans.markReturned} onPress={handleMarkReturned} />
          </View>
          {/* Extend, plus Ask for it back when it's overdue. Hidden once the borrower says it's back. */}
          {!reported && (
            <View style={styles.buttons}>
              <View style={styles.button}>
                <AppButton title={strings.loans.extend} onPress={handleExtend} color={colors.secondary} />
              </View>
              {status === "overdue" && (
                <View style={styles.button}>
                  <AppButton title={strings.loans.askBack} onPress={handleAskBack} color={colors.surfaceRaised} />
                </View>
              )}
            </View>
          )}
        </>
      )}

      {/* Things you borrowed: tell the owner you've handed it back */}
      {isOpen && direction === "borrowed" && (
        reported ? (
          <Text style={styles.note}>{strings.loans.waitingForOwner}</Text>
        ) : (
          <View style={styles.fullButton}>
            <AppButton title={strings.loans.reportReturned} onPress={handleReportReturned} color={colors.secondary} />
          </View>
        )
      )}
    </Card>
  );
};

const LoanItems = ({ user }: Props) => {
  // Read every time the page is shown, so new loans appear. refresh = re-read after a button
  const { data: loans, error, reload: refresh } = useFocusData(useCallback(() => getLoansForUser(user.id), [user.id]));

  // Empty until the first load is done (the spinner shows meanwhile)
  const lentOut = loans?.lentOut ?? [];
  const borrowed = loans?.borrowed ?? [];
  const countOf = (status: LoanStatus) => [...lentOut, ...borrowed].filter((e) => e.status === status).length;

  // null = not chosen yet: open Overdue when something is late, otherwise Active
  const [chosenTab, setChosenTab] = useState<LoanStatus | null>(null);
  const tab = chosenTab ?? (countOf("overdue") > 0 ? "overdue" : "active");

  // Only this tab's loans, still split into Lent out / Borrowed. Empty parts are left out.
  const sections = [
    { title: strings.loans.lentOut, direction: "lentOut" as const, data: lentOut.filter((e) => e.status === tab) },
    { title: strings.loans.borrowed, direction: "borrowed" as const, data: borrowed.filter((e) => e.status === tab) },
  ].filter((section) => section.data.length > 0);

  return (
    <Screen text={strings.loans.title}>
      <View style={styles.tabs}>
        <Tabs
          tabs={TABS.map((status) => ({
            value: status,
            label: strings.loans.tab(strings.common.status[status], countOf(status)),
          }))}
          selected={tab}
          onChange={setChosenTab}
        />
      </View>

      {!loans ? (
        <Loading error={error} onRetry={refresh} />
      ) : (
        <SectionList
          showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
          sections={sections}
          keyExtractor={(entry) => entry.loan.id}
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionTitle}>{section.title}</Text>
          )}
          renderItem={({ item, section }) => (
            <LoanCard entry={item} direction={section.direction} onChanged={refresh} />
          )}
          ListEmptyComponent={<EmptyText>{strings.loans.empty[tab]}</EmptyText>}
          contentContainerStyle={styles.list}
          stickySectionHeadersEnabled={false}
        />
      )}
    </Screen>
  );
};

export default LoanItems;

const styles = StyleSheet.create({
  tabs: {
    marginTop: 16,
  },
  list: {
    paddingBottom: 24,
  },
  // Small uppercase group headings: "LENT OUT", "BORROWED"
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: colors.textMuted,
    marginTop: 24,
    marginBottom: 10,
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
  overdue: {
    color: colors.destructive,
    fontWeight: "bold",
  },
  // A short message on the card, e.g. "Anna says it's returned. Please confirm."
  note: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.warning,
    marginTop: 10,
  },
  buttons: {
    flexDirection: "row", // side by side
    gap: 10,
    marginTop: 10,
  },
  button: {
    flex: 1, // buttons share the width equally
  },
  fullButton: {
    marginTop: 12,
  },
});
