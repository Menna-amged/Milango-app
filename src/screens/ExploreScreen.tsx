import React, { useEffect } from "react";
import { View, FlatList, ActivityIndicator, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import RepoCard from "../components/RepoCard";
import { loadRepos, setPerPage } from "../redux/actions/repoActions";

import FilterBar from "../components/FilterBar";
import useThemeColors from "../hooks/useThemeColors";

export default function ExploreScreen() {
  const dispatch = useDispatch();
  const theme = useThemeColors();

  const { repos, loading, perPage, error } = useSelector(
    (state: RootState) => state.repos
  );

  useEffect(() => {
    dispatch<any>(loadRepos(perPage));
  }, [perPage]);

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 12,
        backgroundColor: theme.background,
      }}
    >
      <Text
        style={{
          color: theme.text,
          marginTop: 14,
          marginBottom: 16,
          fontWeight: "500",
          fontSize: 22,
        }}
      >
        Explore popular
      </Text>

      <FilterBar
        perPage={perPage}
        setPerPage={(value) => dispatch(setPerPage(value))}
      />

      {error && (
        <Text
          style={{
            color: theme.error,
            textAlign: "center",
            marginVertical: 8,
          }}
        >
          {error}
        </Text>
      )}

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={repos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <RepoCard repo={item} />}
        />
      )}
    </View>
  );
}
