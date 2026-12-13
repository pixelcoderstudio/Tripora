import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useLocalStorage } from "./useLocalStorage";

type ContextValue = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  saved: string[];
  toggleSaved: (id: string) => void;
  notify: (message: string) => void;
};
const TriporaContext = createContext<ContextValue | null>(null);

export function TriporaProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<"light" | "dark">(
    "tripora-theme",
    "light",
    (value): value is "light" | "dark" => value === "light" || value === "dark",
  );
  const [saved, setSaved] = useLocalStorage<string[]>(
    "tripora-saved",
    [],
    (value): value is string[] =>
      Array.isArray(value) && value.every((item) => typeof item === "string"),
  );
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const nextToast = useRef(0);
  const notify = useCallback((message: string) => {
    const id = ++nextToast.current;
    setToasts((items) => [...items.slice(-2), { id, message }]);
    timers.current.push(
      setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 5000),
    );
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggleSaved = (id: string) => {
    const exists = saved.includes(id);
    setSaved((items) => (exists ? items.filter((item) => item !== id) : [...items, id]));
    notify(
      exists ? "Journey removed from your saved trips." : "A little inspiration, saved for later.",
    );
  };
  return (
    <TriporaContext.Provider
      value={{
        theme,
        toggleTheme: () => setTheme((value) => (value === "light" ? "dark" : "light")),
        saved,
        toggleSaved,
        notify,
      }}
    >
      {children}
      <div className="toast-stack" aria-live="polite" aria-atomic="false">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              className="toast"
              key={toast.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 30 }}
            >
              <span className="toast-check">
                <Check size={16} />
              </span>
              <p>{toast.message}</p>
              <button
                className="icon-button"
                aria-label="Dismiss notification"
                onClick={() => setToasts((items) => items.filter((item) => item.id !== toast.id))}
              >
                <X size={17} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </TriporaContext.Provider>
  );
}

export function useTripora() {
  const context = useContext(TriporaContext);
  if (!context) throw new Error("useTripora must be used within TriporaProvider");
  return context;
}
