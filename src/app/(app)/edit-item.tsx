import { useAuth } from "../../context/AuthContext";
import EditItemsList from "../../screens/EditItemsList";

export default function EditItemPage() {
  const { user } = useAuth();
  if (!user) return null;
  return <EditItemsList user={user} />;
}
