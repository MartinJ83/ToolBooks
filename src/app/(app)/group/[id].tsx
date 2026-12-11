import { useLocalSearchParams } from "expo-router";
import { useAuth } from "../../../context/AuthContext";
import GroupDetails from "../../../screens/GroupDetails";

// One group's page, e.g. /group/g1. Opened from the Groups page.
export default function GroupPage() {
  const { id } = useLocalSearchParams<{ id: string }>(); // the [id] part of the address
  const { user } = useAuth();
  if (!user) return null;
  return <GroupDetails groupId={id} me={user} />;
}
