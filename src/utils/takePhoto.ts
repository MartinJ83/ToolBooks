import * as ImagePicker from "expo-image-picker";

export type PhotoResult =
  | { ok: true; uri: string }
  | { ok: false; reason: "denied" | "canceled" };

// Asks for camera permission, opens the camera and returns the photo's local uri.
// `aspect` sets the crop shape, e.g. [1, 1] for a square profile picture.
export const takePhoto = async (aspect: [number, number] = [4, 3]): Promise<PhotoResult> => {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    return { ok: false, reason: "denied" };
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect,
    quality: 0.7,
  });

  if (result.canceled) {
    return { ok: false, reason: "canceled" };
  }
  return { ok: true, uri: result.assets[0].uri };
};

// Opens the photo library and returns the chosen picture's local uri.
// No permission needed: the system picker only hands over the photo the user picks.
// `aspect` sets the crop shape, e.g. [1, 1] for a square profile picture.
export const pickPhoto = async (aspect: [number, number] = [4, 3]): Promise<PhotoResult> => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect,
    quality: 0.7,
  });

  if (result.canceled) {
    return { ok: false, reason: "canceled" };
  }
  return { ok: true, uri: result.assets[0].uri };
};
