import { useAuth } from "../../context/AuthContext";
import GroupItemsList from "../../screens/GroupItemsList";

export default function GroupItemsPage() {
  const { user } = useAuth();
  if (!user) return null;
  return <GroupItemsList user={user} />;
}
