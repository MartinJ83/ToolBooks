import { useAuth } from "../../context/AuthContext";
import LoanItems from "../../screens/LoanItems";

export default function LoanPage() {
  const { user } = useAuth();
  if (!user) return null;
  return <LoanItems user={user} />;
}