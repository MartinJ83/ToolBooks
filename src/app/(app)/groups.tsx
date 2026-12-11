import { useAuth } from "../../context/AuthContext";
import GroupList from "../../screens/GroupList";

export default function GroupsPage() {
  const { user } = useAuth();
  if (!user) return null;
  return <GroupList user={user} />;
}
