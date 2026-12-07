import { createContext, useContext } from "react";

const ThemeContext = createContext({ theme: "light" });

export function ThemeProvider({ children }) {
  document.documentElement.classList.add("site-light");
  try {
    localStorage.removeItem("ee-theme");
  } catch {
    /* storage can be unavailable in private mode */
  }

  return (
    <ThemeContext.Provider value={{ theme: "light" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
