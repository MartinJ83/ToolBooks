import { StyleSheet, Text, View } from "react-native";
import AppButton from "./AppButton";
import Spinner from "./Spinner";
import { colors } from "../theme/colors";
import { strings } from "../screens/strings";

type Props = {
  error?: unknown; // from useFocusData: set when loading failed
  onRetry: () => void; // load again, e.g. useFocusData's reload
};

// What a page shows before its data is there: the spinner, or a message with "Try again" if loading failed.
const Loading = ({ error, onRetry }: Props) => {
  if (!error) return <Spinner />;
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{strings.common.loadFailed}</Text>
      <AppButton title={strings.common.tryAgain} onPress={onRetry} />
    </View>
  );
};

export default Loading;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: 16,
    paddingHorizontal: 24,
  },
  text: {
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 21,
  },
});
