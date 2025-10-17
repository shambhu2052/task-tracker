import { useEffect, useState } from "react";

export const useDebounceSearch = (value: string) => {
  const [debounceValue, setDebounceValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceValue(value);
    }, 4000);
    return () => clearTimeout(timer);
  }, [value]);
  return debounceValue;
};
