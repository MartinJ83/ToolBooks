import { Alert } from "react-native";
import { strings } from "../screens/strings";
import { pickPhoto, takePhoto, type PhotoResult } from "./takePhoto";

type Options = {
  title?: string; // heading of the choice pop-up, "Add a photo" by default
  aspect?: [number, number]; // crop shape, e.g. [1, 1] for a round profile picture
};

// Shows "Take photo / Choose from library / Cancel" and runs onPicked with the photo's uri.
// Denied permission and a missing camera (e.g. the iOS simulator) get an alert; cancel does nothing.
export const askForPhoto = (onPicked: (uri: string) => void, { title = strings.photo.addTitle, aspect }: Options = {}) => {
  const run = async (getPhoto: () => Promise<PhotoResult>) => {
    try {
      const result = await getPhoto();
      if (result.ok) {
        onPicked(result.uri);
      } else if (result.reason === "denied") {
        Alert.alert(strings.photo.deniedTitle, strings.photo.deniedMessage);
      } // canceled: nothing changes
    } catch {
      Alert.alert(strings.photo.noCameraTitle, strings.photo.noCameraMessage);
    }
  };

  Alert.alert(title, undefined, [
    { text: strings.photo.take, onPress: () => run(() => takePhoto(aspect)) },
    { text: strings.photo.chooseFromLibrary, onPress: () => run(() => pickPhoto(aspect)) },
    { text: strings.common.cancel, style: "cancel" },
  ]);
};
