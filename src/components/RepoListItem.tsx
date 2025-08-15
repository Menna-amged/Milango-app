import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Repo } from "../redux/types";
import { AntDesign, Octicons } from "@expo/vector-icons";
import useThemeColors from "../hooks/useThemeColors";

type Props = { repo: Repo };

function formatNumber(n: number | undefined) {
  if (!n && n !== 0) return "-";
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function RepoListItem({ repo }: Props) {
  const theme = useThemeColors();

  return (
    <View
      style={[
        styles.item,
        {
          backgroundColor: theme.cardBackground,
        
          borderColor: theme.border,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <AntDesign
          name="book"
          size={22}
          color={theme.main}
          style={{ marginRight: 6 }}
        />
        <Text style={[styles.name, { color: theme.secondary }]} numberOfLines={1}>
          {repo.full_name}
        </Text>
      </View>

      {repo.description ? (
        <Text style={[styles.desc, { color: theme.text }]} numberOfLines={3}>
          {repo.description}
        </Text>
      ) : null}

      <View style={[styles.divider, { borderBottomColor: theme.border }]} />

      <View style={styles.footerRow}>
        <Text style={[styles.lang, { color: theme.secondary }]}>
          {repo.language ?? "Unknown"}
        </Text>

        <AntDesign name="staro" size={18} color={theme.main} />
        <Text style={[styles.stat, { color: theme.text }]}>
          {formatNumber(repo.stargazers_count)}
        </Text>

        <Octicons
          name="git-branch"
          size={18}
          color={theme.main}
          style={{ marginLeft: 16 }}
        />
        <Text style={[styles.stat, styles.statGap, { color: theme.text }]}>
          {formatNumber((repo as any).forks_count ?? repo.forks)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1, // for theme border
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  name: {
    fontSize: 20,
    fontWeight: "500",
    flexShrink: 1,
  },
  desc: {
    fontSize: 14,
    marginBottom: 12,
    marginTop: 2,
  },
  divider: {
    borderBottomWidth: 1,
    marginBottom: 8,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 5,
    paddingVertical: 3,
  },
  lang: {
    fontSize: 14,
    marginRight: 6,
  },
  stat: {
    fontSize: 14,
  },
  statGap: { marginLeft: 4 },
});
