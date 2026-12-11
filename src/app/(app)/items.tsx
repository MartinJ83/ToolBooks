import { useAuth } from "../../context/AuthContext";
import ItemList from "../../screens/ItemList";

export default function ItemsPage() {
  const { user } = useAuth();
  if (!user) return null;
  return <ItemList user={user} />;
}
