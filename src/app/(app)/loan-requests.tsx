import { useAuth } from "../../context/AuthContext";
import LoanRequestsItems from "../../screens/LoanRequestsItems";

export default function LoanRequestsPage() {
  const { user } = useAuth();
  if (!user) return null;
  return <LoanRequestsItems user={user} />;
}