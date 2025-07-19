import { useThemeContext } from "../hooks/useThemeContext";

export const ThemeSelector = () => {
  const { theme, setTheme } = useThemeContext();

  return (
    <>
      <button onClick={() => setTheme("light")}>Set Light Theme</button>
      <button onClick={() => setTheme("dark")}>Set Dark Theme</button>
      <p>{`Current Theme: ${theme}`}</p>
    </>
  );
};
