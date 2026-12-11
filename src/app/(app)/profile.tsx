import { useAuth } from "../../context/AuthContext";
import ProfileItems from "../../screens/ProfileItems";

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;
  return <ProfileItems user={user} />;
}