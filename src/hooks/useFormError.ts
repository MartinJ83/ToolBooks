import { useState } from "react";

export const useFormError = () => {
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  const clearOnChange = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setError(null);
  };

  return { error, setError, clearError, clearOnChange };
};