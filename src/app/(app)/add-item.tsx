import { useState } from "react";
import { router } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { addItem } from "../../data/items";
import AddNewItems from "../../screens/AddNewItems";

export default function AddItemPage() {
  const { user } = useAuth();
  // A new key after each add gives an empty form next time (the drawer keeps pages alive).
  const [formKey, setFormKey] = useState(0);

  if (!user) return null;
  return (
    <AddNewItems
      key={formKey}
      ownerId={user.id}
      onAdd={(item) => {
        addItem(item);
        setFormKey((key) => key + 1);
        router.navigate("/items");
      }}
    />
  );
}
