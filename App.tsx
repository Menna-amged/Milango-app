import React, { useState, useEffect } from 'react';
import { Provider as PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './src/redux/store';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import Header from './src/components/Header';
import { Appearance } from 'react-native';
import colors from './src/config/colors';
import { SafeAreaProvider } from 'react-native-safe-area-context';


export default function App() {
  const [scheme, setScheme] = useState(Appearance.getColorScheme() || 'light');

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setScheme(colorScheme || 'light');
    });
    return () => subscription.remove();
  }, []);

  const themeColors = colors[scheme];
  const isDark = scheme === 'dark';

  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: themeColors.background,
      card: themeColors.cardBackground,
      text: themeColors.text,
      border: themeColors.border,
      primary: themeColors.main,
    },
  };

  const paperTheme = {
    ...(isDark ? MD3DarkTheme : MD3LightTheme),
    colors: {
      ...(isDark ? MD3DarkTheme.colors : MD3LightTheme.colors),
      primary: themeColors.main,
      background: themeColors.background,
      surface: themeColors.cardBackground,
      onSurface: themeColors.text,
      placeholder: themeColors.gray,
      error: themeColors.error,
    },
  };

  return (
      <SafeAreaProvider>
        <ReduxProvider store={store}>
        <PaperProvider theme={paperTheme}>
          <NavigationContainer theme={navigationTheme} key={scheme}>
            <Header />
            <AppNavigator />
          </NavigationContainer>
        </PaperProvider>
      </ReduxProvider>
      </SafeAreaProvider>

  );
}
