import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  TextInput,
  Animated,
} from 'react-native';
import { Modal, Portal } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { languages } from '../config/languages';
import useThemeColors from '../hooks/useThemeColors';

interface Props {
  visible: boolean;
  onDismiss: () => void;
  onSelect: (lang: string) => void;
}

export default function LanguageModal({ visible, onDismiss, onSelect }: Props) {
  const [search, setSearch] = useState('');
  const [filteredLanguages, setFilteredLanguages] = useState(languages);
  const scaleAnim = useState(new Animated.Value(0.8))[0];
  const opacityAnim = useState(new Animated.Value(0))[0];
  const theme = useThemeColors();

  useEffect(() => {
    setFilteredLanguages(
      languages.filter((lang) =>
        lang.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 0.8,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss}>
        <Animated.View
          style={[
            styles.container,
            { 
              backgroundColor: theme.cardBackground,
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim
            },
          ]}
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.text }]}>
              Select Language
            </Text>
            <TouchableOpacity
              style={[styles.closeButton, { backgroundColor: theme.lightGray }]}
              onPress={onDismiss}
            >
              <Ionicons name="close" size={18} color={theme.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <TextInput
              style={[
                styles.searchInput,
                { 
                  borderColor: theme.gray,
                  color: theme.text
                }
              ]}
              placeholder="Filter Languages"
              placeholderTextColor={theme.gray}
              value={search}
              onChangeText={setSearch}
            />
            <Ionicons
              name="search"
              size={20}
              color={theme.gray}
              style={styles.searchIcon}
            />
          </View>

          <FlatList
            data={filteredLanguages}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.langItemContainer,
                  { borderBottomColor: theme.gray }
                ]}
                onPress={() => {
                  onSelect(item);
                  onDismiss();
                }}
              >
                <Text style={[styles.langItem, { color: theme.text }]}>
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </Animated.View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    height: '80%',
    marginHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
  },
  searchContainer: {
    position: 'relative',
    marginVertical: 15,
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    paddingRight: 32,
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIcon: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  langItemContainer: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
  },
  langItem: {
    fontSize: 16,
  },
});
