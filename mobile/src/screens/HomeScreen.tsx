import React, { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";

import { colors, fonts, radii, spacing } from "../theme";
import { FoxMarkIcon, HeadphonesIcon, SearchIcon, ChevronRightIcon } from "../components/icons";
import {
  NEW_TESTAMENT_BOOKS,
  OLD_TESTAMENT_BOOKS,
  type BookSummary,
  type Testament,
} from "../data/books/books";
import { JOHN_3 } from "../data/books/reader-content";
import type { RootTabParamList } from "../navigation/types";

type Navigation = BottomTabNavigationProp<RootTabParamList>;

const CONTINUE_PROGRESS = 16 / JOHN_3.totalVerses;

export function HomeScreen() {
  const navigation = useNavigation<Navigation>();
  const [testament, setTestament] = useState<Testament>("old");

  const books = useMemo(
    () => (testament === "old" ? OLD_TESTAMENT_BOOKS : NEW_TESTAMENT_BOOKS),
    [testament]
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <FlatList
        data={books}
        key="grid-3"
        numColumns={3}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <BookTile book={item} onPress={() => navigation.navigate("Reader")} />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Wordmark />
            <SearchBar />
            <ContinueReadingCard
              onPress={() => navigation.navigate("Reader")}
              onListenPress={() => navigation.navigate("Reader", { mode: "listening" })}
            />
            <TestamentTabs testament={testament} onChange={setTestament} />
          </View>
        }
      />
    </SafeAreaView>
  );
}

function Wordmark() {
  return (
    <View style={styles.wordmarkRow}>
      <View style={styles.wordmarkBadge}>
        <FoxMarkIcon size={19} color={colors.accent} />
      </View>
      <View>
        <Text style={styles.wordmarkTitle}>THE BIBLE</Text>
        <Text style={styles.wordmarkSubtitle}>read. listen. understand.</Text>
      </View>
    </View>
  );
}

function SearchBar() {
  return (
    <View style={styles.searchBar}>
      <SearchIcon size={17} color={colors.textMuted} />
      <Text style={styles.searchPlaceholder}>Search scripture, books, verses&hellip;</Text>
    </View>
  );
}

function ContinueReadingCard({
  onPress,
  onListenPress,
}: {
  onPress: () => void;
  onListenPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.continueCard}>
      <LinearGradient
        colors={[colors.surface2, colors.surface1]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.continueGlow} />
      <View style={styles.continueTopRow}>
        <Text style={styles.continueLabel}>Continue Reading</Text>
        <ChevronRightIcon size={15} color={colors.textSecondary} />
      </View>
      <Text style={styles.continueTitle}>
        {JOHN_3.book} {JOHN_3.chapter}
      </Text>
      <Text style={styles.continueSubtitle}>
        Verse 16 &middot; 16 of {JOHN_3.totalVerses}
      </Text>
      <View style={styles.progressRow}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${CONTINUE_PROGRESS * 100}%` }]} />
        </View>
        <Text style={styles.progressLabel}>{Math.round(CONTINUE_PROGRESS * 100)}%</Text>
      </View>
      <View style={styles.continueActions}>
        <Pressable onPress={onPress} style={styles.resumeButton}>
          <Text style={styles.resumeButtonText}>Resume Reading</Text>
        </Pressable>
        <Pressable onPress={onListenPress} style={styles.listenIconButton}>
          <HeadphonesIcon size={17} color={colors.accent} />
        </Pressable>
      </View>
    </Pressable>
  );
}

function TestamentTabs({
  testament,
  onChange,
}: {
  testament: Testament;
  onChange: (t: Testament) => void;
}) {
  return (
    <View style={styles.tabs}>
      <Pressable
        onPress={() => onChange("old")}
        style={[styles.tab, testament === "old" && styles.tabActive]}
      >
        <Text style={[styles.tabText, testament === "old" && styles.tabTextActive]}>
          Old Testament
        </Text>
      </Pressable>
      <Pressable
        onPress={() => onChange("new")}
        style={[styles.tab, testament === "new" && styles.tabActive]}
      >
        <Text style={[styles.tabText, testament === "new" && styles.tabTextActive]}>
          New Testament
        </Text>
      </Pressable>
    </View>
  );
}

function BookTile({ book, onPress }: { book: BookSummary; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.bookTile}>
      <Text style={styles.bookTileChapters}>{book.chapters} ch</Text>
      <Text style={styles.bookTileName}>{book.shortName}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bg },
  listContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  header: { gap: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.lg },
  gridRow: { gap: spacing.sm },

  wordmarkRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  wordmarkBadge: {
    width: 34,
    height: 34,
    borderRadius: radii.md,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  wordmarkTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.textPrimary, letterSpacing: 0.5 },
  wordmarkSubtitle: { fontFamily: fonts.sansMedium, fontSize: 11, color: colors.textMuted, marginTop: 2 },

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
  searchPlaceholder: { fontFamily: fonts.sansRegular, fontSize: 14, color: colors.textMuted },

  continueCard: {
    borderRadius: radii.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    overflow: "hidden",
    gap: spacing.md,
  },
  continueGlow: {
    position: "absolute",
    top: -40,
    right: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.accentSoft,
  },
  continueTopRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  continueLabel: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    letterSpacing: 1.2,
    color: colors.accent,
    textTransform: "uppercase",
  },
  continueTitle: { fontFamily: fonts.display, fontSize: 26, color: colors.textPrimary },
  continueSubtitle: { fontFamily: fonts.sansMedium, fontSize: 13, color: colors.textSecondary, marginTop: -6 },
  progressRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  progressTrack: { flex: 1, height: 5, borderRadius: 3, backgroundColor: colors.surface3, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 3, backgroundColor: colors.accent },
  progressLabel: { fontFamily: fonts.sansMedium, fontSize: 12, color: colors.textMuted },
  continueActions: { flexDirection: "row", gap: spacing.sm, marginTop: 2 },
  resumeButton: {
    flex: 1,
    backgroundColor: colors.accent,
    borderRadius: radii.md,
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  resumeButtonText: { fontFamily: fonts.sansBold, fontSize: 14, color: colors.accentText },
  listenIconButton: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surface3,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    alignItems: "center",
    justifyContent: "center",
  },

  tabs: {
    flexDirection: "row",
    backgroundColor: colors.surface1,
    borderRadius: radii.lg,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.borderSoft,
  },
  tab: { flex: 1, borderRadius: radii.md, paddingVertical: 10, alignItems: "center" },
  tabActive: { backgroundColor: colors.accent },
  tabText: { fontFamily: fonts.sansBold, fontSize: 13, color: colors.textSecondary },
  tabTextActive: { color: colors.accentText },

  bookTile: {
    flex: 1,
    minHeight: 64,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  bookTileChapters: { fontFamily: fonts.sansBold, fontSize: 10, color: colors.accent },
  bookTileName: { fontFamily: fonts.sansSemiBold, fontSize: 13, color: colors.textPrimary, lineHeight: 16 },
});
