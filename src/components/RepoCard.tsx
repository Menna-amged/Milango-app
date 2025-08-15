import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Repo } from "../redux/types";
import { AntDesign } from "@expo/vector-icons";
import useThemeColors from "../hooks/useThemeColors";

interface Props {
  repo: Repo;
}

function timeAgo(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 24) return `Updated ${diffHours} hours ago`;
  if (diffDays === 1) return `Updated yesterday`;
  return `Updated ${diffDays} days ago`;
}

export default function RepoCard({ repo }: Props) {
  const theme = useThemeColors();

  return (
    <View style={[styles.card, { backgroundColor: theme.cardBackground,  }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.tag, { color: theme.gray }]}>Trending repository</Text>
        <View style={styles.starRow}>
          <AntDesign name="staro" size={18} color={theme.main} />
          <Text style={[styles.starText, { color: theme.text }]}>Star</Text>
          <View style={[styles.countBadge, { backgroundColor: theme.badgeBackground }]}>
            <Text style={[styles.countText, { color: theme.countText }]}>
              {(repo.stargazers_count / 1000).toFixed(1)}K
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.repoRow}>
        <AntDesign name="book" size={22} style={[styles.icon, { color: theme.main }]} />
        <Text style={[styles.name, { color: theme.secondary }]}>{repo.full_name}</Text>
      </View>

      <Text style={[styles.desc, { color: theme.text }]} numberOfLines={3}>
        {repo.description}
      </Text>

      <View style={[styles.infoRow, { borderTopColor: theme.border }]}>
        <Text style={[styles.updated, { color: theme.gray }]}>{timeAgo(repo.updated_at)}</Text>
        {repo.language && <Text style={[styles.lang, { color: theme.secondary }]}>{repo.language}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  tag: {
    fontSize: 13,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  repoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  icon: {
    marginRight: 6,
  },
  name: {
    fontSize: 20,
    fontWeight: "500",
    flexShrink: 1,
  },
  starRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  starText: {
    marginLeft: 4,
    marginRight: 8,
    fontSize: 15,
  },
  countBadge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginLeft: 5,
  },
  countText: {
    fontSize: 15,
  },
  desc: {
    fontSize: 15,
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    borderTopWidth: 1,
    paddingTop: 8,
  },
  updated: {
    fontSize: 13,
  },
  lang: {
    fontSize: 13,
    fontWeight: "bold",
  },
});
