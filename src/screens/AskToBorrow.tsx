// 1. external packages
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
// 2. components, hooks
import AppButton from "../component/AppButton";
import ErrorMessage from "../component/ErrorMessage";
import Field from "../component/Field";
import GroupItemRow from "../component/GroupItemRow";
import InputFields from "../component/InputFields";
import Screen from "../component/Screen";
import { useFormError } from "../hooks/useFormError";
// 3. data, types, styles, texts
import type { GroupItemEntry } from "../data/groups";
import { cancelRequest, createRequest, getPendingRequest } from "../data/loanRequests";
import { LOAN_DAYS } from "../data/loans";
import { firstName, type User } from "../types/user";
import { colors } from "../theme/colors";
import { strings } from "./strings";

type Props = {
  entry: GroupItemEntry; // the item to borrow, with its owner and loan status
  me: User; // the one asking
  onSent: () => void; // the request was saved or cancelled: close the pop-up and refresh the list
  onClose: () => void;
};

// Pop-up: the item, a short explanation, an optional message to the owner and Send.
const AskToBorrow = ({ entry, me, onSent, onClose }: Props) => {
  const { error, setError, clearOnChange } = useFormError();
  const [message, setMessage] = useState("");

  const { item, owner, status } = entry;
  const ownerName = owner ? firstName(owner.name) : strings.borrow.theOwner;
  const pending = getPendingRequest(item.id, me.id); // a request you sent that's still unanswered
  const alreadyAsked = !!pending;

  const handleSend = () => {
    if (!createRequest(item.id, me.id, message)) {
      setError(strings.borrow.notSent);
      return;
    }
    Alert.alert(strings.borrow.sentTitle, strings.borrow.sent(item.name, ownerName));
    onSent();
  };

  // Changed your mind: ask first, then remove the request
  const handleCancel = () => {
    if (!pending) return;
    Alert.alert(strings.loanRequests.cancelTitle, strings.loanRequests.cancelMessage(item.name), [
      { text: strings.loanRequests.keep, style: "cancel" },
      {
        text: strings.loanRequests.cancelRequest,
        style: "destructive",
        onPress: () => {
          cancelRequest(pending.id, me.id);
          onSent();
        },
      },
    ]);
  };

  return (
    <Screen text={strings.borrow.title} subtitle={strings.borrow.subtitle(ownerName)} onClose={onClose}>
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled" // tapping Send works while the keyboard is open
        showsVerticalScrollIndicator={false} // no scrollbar on the right while scrolling
      >
        <GroupItemRow entry={entry} meId={me.id} requested={alreadyAsked} />

        {alreadyAsked ? (
          <Text style={styles.note}>{strings.borrow.alreadyAsked(ownerName)}</Text>
        ) : (
          <>
            {status !== "available" && <Text style={styles.warning}>{strings.borrow.lentOutNow(ownerName)}</Text>}
            <Text style={styles.note}>{strings.borrow.loanLength(LOAN_DAYS)}</Text>

            <Field label={strings.borrow.message}>
              <InputFields
                value={message}
                onChangeText={clearOnChange(setMessage)}
                placeholder={strings.borrow.messagePlaceholder}
                multiline
              />
            </Field>

            <ErrorMessage message={error} />
          </>
        )}
      </ScrollView>

      {/* Send, or Cancel request if you already asked */}
      <View style={styles.send}>
        {alreadyAsked ? (
          <AppButton title={strings.loanRequests.cancelRequest} onPress={handleCancel} color={colors.destructive} />
        ) : (
          <AppButton title={strings.borrow.send} onPress={handleSend} />
        )}
      </View>
    </Screen>
  );
};

export default AskToBorrow;

const styles = StyleSheet.create({
  form: {
    gap: 18,
    paddingTop: 24,
    paddingBottom: 12,
  },
  note: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textMuted,
  },
  warning: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.warning,
  },
  send: {
    paddingTop: 12, // Screen adds the Close button underneath
  },
});
