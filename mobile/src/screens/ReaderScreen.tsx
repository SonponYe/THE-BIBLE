import React, { useEffect, useRef, useState } from "react";
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";

import { colors, fonts, radii, spacing } from "../theme";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DotsIcon,
  HeadphonesIcon,
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
} from "../components/icons";
import { JOHN_3 } from "../data/books/reader-content";
import type { ReaderMode, RootTabParamList } from "../navigation/types";

type Navigation = BottomTabNavigationProp<RootTabParamList>;
type Route = RouteProp<RootTabParamList, "Reader">;

export function ReaderScreen() {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<Route>();
  const [mode, setMode] = useState<ReaderMode>(route.params?.mode ?? "reading");

  useEffect(() => {
    if (route.params?.mode) setMode(route.params.mode);
  }, [route.params?.mode]);

  if (mode === "listening") {
    return (
      <ListeningView
        onBack={() => setMode("reading")}
        onGoHome={() => navigation.navigate("Home")}
      />
    );
  }

  return (
    <ReadingView
      onListen={() => setMode("listening")}
      onGoHome={() => navigation.navigate("Home")}
    />
  );
}

function ReadingView({ onListen, onGoHome }: { onListen: () => void; onGoHome: () => void }) {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.topBar}>
        <Pressable onPress={onGoHome} style={styles.iconButton}>
          <ChevronLeftIcon size={17} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.topBarTitle}>
          <Text style={styles.topBarBook}>{JOHN_3.book}</Text>
          <Text style={styles.topBarChapter}>Chapter {JOHN_3.chapter}</Text>
        </View>
        <View style={styles.iconButton}>
          <DotsIcon size={17} color={colors.textPrimary} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.readerContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.verseParagraph}>
          {JOHN_3.verses.map((v) => (
            <Text key={v.number}>
              <Text style={styles.verseNumber}>{v.number} </Text>
              <Text style={styles.verseText}>{v.text} </Text>
            </Text>
          ))}
        </Text>
      </ScrollView>

      <View style={styles.controlBar}>
        <Pressable style={styles.controlSmallButton}>
          <ChevronLeftIcon size={15} color={colors.textSecondary} />
        </Pressable>
        <Pressable onPress={onListen} style={styles.listenButton}>
          <HeadphonesIcon size={16} color={colors.accentText} />
          <Text style={styles.listenButtonText}>Listen to this chapter</Text>
        </Pressable>
        <Pressable style={styles.controlSmallButton}>
          <ChevronRightIcon size={15} color={colors.textSecondary} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function ListeningView({ onBack, onGoHome }: { onBack: () => void; onGoHome: () => void }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const glow = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isPlaying) {
      glow.stopAnimation();
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 1100, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0, duration: 1100, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isPlaying, glow]);

  const glowOpacity = glow.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] });
  const glowScale = glow.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] });

  const current = JOHN_3.verses.find((v) => v.number === 16)!;
  const prev = JOHN_3.verses.find((v) => v.number === 15)!;
  const next = JOHN_3.verses.find((v) => v.number === 17)!;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.topBar}>
        <Pressable onPress={onBack} style={styles.iconButton}>
          <ChevronLeftIcon size={17} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.topBarTitle}>
          <Text style={styles.listeningLabel}>Now Listening</Text>
          <Text style={styles.topBarBook}>
            {JOHN_3.book} {JOHN_3.chapter}
          </Text>
        </View>
        <View style={styles.iconButton}>
          <DotsIcon size={17} color={colors.textPrimary} />
        </View>
      </View>

      <View style={styles.artWrap}>
        <Animated.View
          style={[
            styles.artGlow,
            { opacity: glowOpacity, transform: [{ scale: glowScale }] },
          ]}
        />
        <View style={styles.artRing} />
        <View style={styles.artCore}>
          {[10, 18, 24, 16, 11].map((h, i) => (
            <View key={i} style={[styles.bar, { height: h }]} />
          ))}
        </View>
      </View>

      <View style={styles.verseSyncBlock}>
        <Text style={styles.verseSyncDim}>{prev.text}</Text>
        <Text style={styles.verseSyncCurrent}>
          <Text style={styles.verseSyncBadge}> 16 </Text> {current.text}
        </Text>
        <Text style={styles.verseSyncDim}>{next.text}</Text>
      </View>

      <View style={{ flex: 1 }} />

      <View style={styles.scrubberBlock}>
        <View style={styles.scrubberTrack}>
          <View style={[styles.scrubberFill, { width: "38%" }]} />
        </View>
        <View style={styles.scrubberLabels}>
          <Text style={styles.scrubberLabel}>1:42</Text>
          <Text style={styles.scrubberLabel}>4:30</Text>
        </View>
      </View>

      <View style={styles.playbackControls}>
        <Pressable style={styles.speedChip}>
          <Text style={styles.speedChipText}>1.0x</Text>
        </Pressable>
        <Pressable style={styles.transportButton}>
          <SkipBackIcon size={24} color={colors.textPrimary} />
        </Pressable>
        <Pressable onPress={() => setIsPlaying((p) => !p)} style={styles.playButton}>
          {isPlaying ? (
            <PauseIcon size={24} color={colors.accentText} />
          ) : (
            <PlayIcon size={24} color={colors.accentText} />
          )}
        </Pressable>
        <Pressable style={styles.transportButton}>
          <SkipForwardIcon size={24} color={colors.textPrimary} />
        </Pressable>
        <Pressable style={styles.speedChip} onPress={onGoHome}>
          <ChevronLeftIcon size={16} color={colors.textSecondary} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bg },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: radii.md,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  topBarTitle: { alignItems: "center" },
  topBarBook: { fontFamily: fonts.display, fontSize: 17, color: colors.textPrimary },
  topBarChapter: { fontFamily: fonts.sansMedium, fontSize: 11, color: colors.textMuted, marginTop: 2 },
  listeningLabel: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    letterSpacing: 1.2,
    color: colors.accent,
    textTransform: "uppercase",
  },

  readerContent: { paddingHorizontal: spacing.xxl, paddingTop: spacing.xs, paddingBottom: 140 },
  verseParagraph: { fontFamily: fonts.serifRegular, fontSize: 17, lineHeight: 31, color: colors.textPrimary },
  verseNumber: { fontFamily: fonts.sansBold, fontSize: 12, color: colors.accent },
  verseText: { fontFamily: fonts.serifRegular, fontSize: 17, color: colors.textPrimary },

  controlBar: {
    position: "absolute",
    left: spacing.xl,
    right: spacing.xl,
    bottom: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.xl,
    padding: spacing.sm,
  },
  controlSmallButton: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.surface3,
    alignItems: "center",
    justifyContent: "center",
  },
  listenButton: {
    flex: 1,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.accent,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  listenButtonText: { fontFamily: fonts.sansBold, fontSize: 14, color: colors.accentText },

  artWrap: { alignItems: "center", justifyContent: "center", paddingVertical: spacing.xxl },
  artGlow: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: colors.accentSoft,
  },
  artRing: {
    position: "absolute",
    width: 162,
    height: 162,
    borderRadius: 81,
    borderWidth: 1,
    borderColor: colors.borderSoft,
  },
  artCore: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  bar: { width: 4, borderRadius: 2, backgroundColor: colors.accent },

  verseSyncBlock: { alignItems: "center", gap: spacing.md, paddingHorizontal: 30 },
  verseSyncDim: {
    fontFamily: fonts.serifRegular,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 20,
  },
  verseSyncCurrent: {
    fontFamily: fonts.serifRegular,
    fontSize: 19,
    color: colors.textPrimary,
    textAlign: "center",
    lineHeight: 30,
  },
  verseSyncBadge: {
    fontFamily: fonts.sansBold,
    fontSize: 11,
    color: colors.accent,
    backgroundColor: colors.accentSoft2,
    borderRadius: 6,
  },

  scrubberBlock: { paddingHorizontal: spacing.xxl },
  scrubberTrack: { height: 4, borderRadius: 2, backgroundColor: colors.surface3, overflow: "hidden" },
  scrubberFill: { height: "100%", borderRadius: 2, backgroundColor: colors.accent },
  scrubberLabels: { flexDirection: "row", justifyContent: "space-between", marginTop: 7 },
  scrubberLabel: { fontFamily: fonts.sansMedium, fontSize: 11, color: colors.textMuted },

  playbackControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xl,
    paddingVertical: spacing.xl,
  },
  speedChip: {
    width: 42,
    height: 42,
    borderRadius: radii.md,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  speedChipText: { fontFamily: fonts.sansBold, fontSize: 12, color: colors.textSecondary },
  transportButton: { width: 46, height: 46, alignItems: "center", justifyContent: "center" },
  playButton: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
});
