import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useThemeColors from '../hooks/useThemeColors';
import LanguageModal from './LanguageModal';

interface Props {
  selectedLang?: string;
  onSelect: (lang: string) => void;
}

export default function LanguageDropdown({ selectedLang, onSelect }: Props) {
  const [modalVisible, setModalVisible] = useState(false);
  const theme = useThemeColors();

  return (
    <View>
      <TouchableOpacity
        style={[styles.dropdown, { backgroundColor: theme.cardBackground, shadowColor: theme.black }]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={[styles.label, { color: theme.gray }]}>Language:</Text>

        <View style={styles.valueWrap}>
          <Text
            style={[styles.value, { color: theme.text }]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {selectedLang || 'Any'}
          </Text>
        </View>

        <Ionicons
          name="chevron-down"
          size={18}
          color={theme.text}
          style={styles.chev}
        />
      </TouchableOpacity>

      <LanguageModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        onSelect={(lang) => {
          onSelect(lang);
          setModalVisible(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 15,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  label: {
    fontSize: 14,
    marginRight: 6,
    flexShrink: 0,
  },
  valueWrap: {
    flex: 1,
    minWidth: 0, 
  },
  value: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  chev: {
    marginLeft: 6,
    flexShrink: 0,
  },
});
