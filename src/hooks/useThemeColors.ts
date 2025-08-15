import { useState, useEffect } from "react";
import { Appearance } from "react-native";
import colors from "../config/colors";


export default function useThemeColors() {
  const [scheme, setScheme] = useState(Appearance.getColorScheme() || "light");

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setScheme(colorScheme || "light");
    });
    return () => subscription.remove();
  }, []);

  const themeColors = colors[scheme];

  return {
    ...themeColors,
    isDark: scheme === "dark",
    scheme,
  };
}
