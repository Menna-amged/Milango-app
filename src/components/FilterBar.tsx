import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Menu, Button } from 'react-native-paper';
import useThemeColors from '../hooks/useThemeColors';

interface PerPageOption {
  label: string;
  value: number;
}

interface Props {
  perPage: number;
  setPerPage: (value: number) => void;
  options?: PerPageOption[];
}

const defaultOptions: PerPageOption[] = [
  { label: 'Top 10', value: 10 },
  { label: 'Top 50', value: 50 },
  { label: 'Top 100', value: 100 },
];

export default function FilterBar({ perPage, setPerPage, options = defaultOptions }: Props) {
  const [menuVisible, setMenuVisible] = useState(false);
  const theme = useThemeColors();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.cardBackground, shadowColor: theme.black },
      ]}
    >
      <Text style={[styles.label, { color: theme.gray }]}>View :</Text>
      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
          <Button
            mode="text"
            onPress={() => setMenuVisible(true)}
            style={styles.button}
            labelStyle={[styles.buttonLabel, { color: theme.text }]}
            icon="chevron-down"
            contentStyle={styles.contentStyle}
          >
            {options.find(o => o.value === perPage)?.label}
          </Button>
        }
      >
        {options.map(option => (
          <Menu.Item
            key={option.value}
            onPress={() => {
              setPerPage(option.value);
              setMenuVisible(false);
            }}
            title={option.label}
            titleStyle={{ color: theme.text }}
          />
        ))}
      </Menu>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 6,
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 2 },
      },
      android: {
        shadowOffset: { width: 0, height: 1 },
      },
    }),
  },
  label: {
    fontSize: 15,
    marginRight: 5,
  },
  button: {
    alignSelf: 'flex-start',
  },
  buttonLabel: {},
  contentStyle: {
    flexDirection: 'row-reverse',
  },
});
