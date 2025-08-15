// src/screens/RepositoriesScreen.tsx
import React, { useEffect } from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { loadRepos } from "../redux/actions/repoActions";
import { setDate, setLanguage } from "../redux/reducers/repoReducer";

import { ActivityIndicator } from "react-native-paper";
import RepoListItem from "../components/RepoListItem";
import LanguageDropdown from "../components/LanguageDropdown";
import DatePickerDropdown from "../components/DatePickerDropdown";
import useThemeColors from "../hooks/useThemeColors";

export default function RepositoriesScreen() {
  const dispatch = useDispatch();
  const theme = useThemeColors();

  const { repos, loading, perPage, date, language, error } = useSelector(
    (state: RootState) => state.repos
  );

  useEffect(() => {
    dispatch<any>(loadRepos(perPage));
  }, [date, language, perPage]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text
        style={{
          color: theme.text,
          marginTop: 14,
          marginBottom: 16,
          fontWeight: "500",
          fontSize: 22,
        }}
      >
        Repositories
      </Text>

      <View style={styles.filterRow}>
        <View style={styles.filterCol}>
          <LanguageDropdown
            selectedLang={language}
            onSelect={(lang) => dispatch(setLanguage(lang))}
          />
        </View>

        <View style={styles.filterCol}>
          <DatePickerDropdown
            selectedDate={date}
            onSelect={(selectedDate) => dispatch(setDate(selectedDate))}
          />
        </View>
      </View>

      {error ? (
        <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text>
      ) : null}

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={repos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <RepoListItem repo={item} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  filterCol: {
    flexBasis: "48%",
    flexGrow: 1,
  },
  errorText: {
    marginBottom: 10,
    fontSize: 14,
  },
});
