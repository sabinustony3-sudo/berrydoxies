import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { validFavorites } from "@/lib/pups";
const FavoritesContext = createContext<{ ids: string[]; toggle: (id: string) => void }>({
  ids: [],
  toggle: () => {},
});
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      setIds(validFavorites(JSON.parse(localStorage.getItem("kattypups-favorites") || "[]")));
    } catch {
      setIds([]);
    }
    setLoaded(true);
    const sync = (e: StorageEvent) => {
      if (e.key === "kattypups-favorites") {
        try {
          setIds(validFavorites(JSON.parse(e.newValue || "[]")));
        } catch {
          setIds([]);
        }
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem("kattypups-favorites", JSON.stringify(ids));
      } catch {
        /* Browsers may block storage; in-session favorites still work. */
      }
    }
  }, [ids, loaded]);
  return (
    <FavoritesContext.Provider
      value={{
        ids,
        toggle: (id) =>
          setIds((old) =>
            validFavorites(old.includes(id) ? old.filter((x) => x !== id) : [...old, id]),
          ),
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
export const useFavorites = () => useContext(FavoritesContext);
