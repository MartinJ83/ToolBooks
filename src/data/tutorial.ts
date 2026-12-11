import Storage from "expo-sqlite/kv-store";

// Remembers, per user, that the tour has been seen. Saved on the phone (expo-sqlite),
// so it survives restarts, unlike the rest of the data, which is still in memory.
const keyFor = (userId: string) => `tutorialSeen:${userId}`;

export const hasSeenTutorial = (userId: string): boolean => {
  try {
    return Storage.getItemSync(keyFor(userId)) === "1";
  } catch {
    return true; // storage not working: better to skip the tour than show it every time
  }
};

export const markTutorialSeen = (userId: string) => {
  try {
    Storage.setItemSync(keyFor(userId), "1");
  } catch {
    // not saved: the tour shows again next login, which is harmless
  }
};

// Forget it, so the tour shows again at the next login (handy when testing).
export const resetTutorial = (userId: string) => {
  try {
    Storage.removeItemSync(keyFor(userId));
  } catch {
    // nothing to do
  }
};
