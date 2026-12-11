import { ReactNode } from "react";
import { Modal } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

type Props = {
  visible: boolean;
  onClose: () => void; // Android back button / iOS swipe-down
  children: ReactNode;
};

// A full-screen pop-up that slides up from the bottom.
// A <Modal> is drawn in its own native window, outside the app's SafeAreaProvider, so the
// pop-up's SafeAreaView would think the notch and status bar are 0 px tall and the title
// would slide up under the clock. Its own SafeAreaProvider measures them again.
const AppModal = ({ visible, onClose, children }: Props) => (
  <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
    <SafeAreaProvider>{children}</SafeAreaProvider>
  </Modal>
);

export default AppModal;
