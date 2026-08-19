import React, { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";

import { colors, fonts, radii, spacing } from "../theme";
import { SearchIcon } from "../components/icons";
import {
  THESAURUS_ENTRIES,
  THESAURUS_WORDS,
  type ThesaurusWord,
} from "../data/thesaurus/thesaurus";
import type { RootTabParamList } from "../navigation/types";

type Navigation = BottomTabNavigationProp<RootTabParamList>;

function capitalize(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function ThesaurusScreen() {
  const navigation = useNavigation<Navigation>();
  const [query, setQuery] = useState<ThesaurusWord>("grace");
  const results = THESAURUS_ENTRIES[query];

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <FlatList
        data={results}
        keyExtractor={(item) => item.ref}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate("Reader")} style={styles.resultCard}>
            <Text style={styles.resultRef}>{item.ref}</Text>
            <Text style={styles.resultSnippet}>&ldquo;{item.snippet}&rdquo;</Text>
          </Pressable>
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Thesaurus</Text>

            <View style={styles.searchBar}>
              <SearchIcon size={17} color={colors.accent} />
              <Text style={styles.searchValue}>{capitalize(query)}</Text>
            </View>

            <View style={styles.chipRow}>
              {THESAURUS_WORDS.map((word) => {
                const active = word === query;
                return (
                  <Pressable
                    key={word}
                    onPress={() => setQuery(word)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {capitalize(word)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.resultCount}>{results.length} references found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bg },
  listContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  header: { gap: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.lg },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.textPrimary },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderRadius: radii.lg,
    paddingVertical: 13,
    paddingHorizontal: spacing.lg,
  },
  searchValue: { fontFamily: fonts.sansSemiBold, fontSize: 14, color: colors.textPrimary },

  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  chip: {
    borderRadius: radii.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
  },
  chipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  chipText: { fontFamily: fonts.sansBold, fontSize: 12, color: colors.textSecondary },
  chipTextActive: { color: colors.accentText },

  resultCount: { fontFamily: fonts.sansMedium, fontSize: 12, color: colors.textMuted, letterSpacing: 0.4 },

  resultCard: {
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  resultRef: { fontFamily: fonts.sansBold, fontSize: 12, color: colors.accent },
  resultSnippet: {
    fontFamily: fonts.serifItalic,
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
  },
});
