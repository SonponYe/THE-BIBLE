import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";

import { colors, fonts, radii, spacing } from "../theme";
import { InfoIcon, SendIcon } from "../components/icons";
import type { RootTabParamList } from "../navigation/types";

type Navigation = BottomTabNavigationProp<RootTabParamList>;

const DEMO_QUESTION = "What's the historical context of the wedding at Cana?";
const DEMO_ANSWER =
  "The wedding at Cana (John 2) took place in a small Galilean village near Nazareth. First-century Jewish weddings often lasted several days, and the host family was responsible for providing wine throughout — running out early would have brought real social shame on them. That cultural backdrop is what gives the account's central event its weight.";
const DEMO_RELATED = "John 2:1-11";

export function AIContextScreen() {
  const navigation = useNavigation<Navigation>();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>AI Context</Text>
          <View style={styles.betaBadge}>
            <Text style={styles.betaBadgeText}>BETA</Text>
          </View>
        </View>

        <View style={styles.guardrail}>
          <InfoIcon size={16} color={colors.accent} />
          <Text style={styles.guardrailText}>
            Context and background only &mdash; not doctrinal guidance or interpretation.
          </Text>
        </View>

        <View style={styles.userBubble}>
          <Text style={styles.userBubbleText}>{DEMO_QUESTION}</Text>
        </View>

        <View style={styles.aiCard}>
          <Text style={styles.aiCardText}>{DEMO_ANSWER}</Text>
          <View style={styles.relatedRow}>
            <Pressable onPress={() => navigation.navigate("Reader")} style={styles.relatedChip}>
              <Text style={styles.relatedChipText}>{DEMO_RELATED}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <View style={styles.inputBar}>
        <Text style={styles.inputPlaceholder}>Ask about a person, place, or event&hellip;</Text>
        <Pressable style={styles.sendButton}>
          <SendIcon size={16} color={colors.accentText} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, gap: spacing.lg },

  titleRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.textPrimary },
  betaBadge: {
    borderRadius: radii.sm,
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.accentSoft,
  },
  betaBadgeText: { fontFamily: fonts.sansBold, fontSize: 10, letterSpacing: 0.6, color: colors.accent },

  guardrail: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  guardrailText: { flex: 1, fontFamily: fonts.sansRegular, fontSize: 12, lineHeight: 18, color: colors.textSecondary },

  userBubble: {
    alignSelf: "flex-end",
    maxWidth: "82%",
    backgroundColor: colors.surface3,
    borderRadius: radii.lg,
    borderBottomRightRadius: 4,
    padding: spacing.md,
  },
  userBubbleText: { fontFamily: fonts.sansMedium, fontSize: 14, color: colors.textPrimary },

  aiCard: {
    alignSelf: "flex-start",
    maxWidth: "92%",
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderRadius: radii.lg,
    borderBottomLeftRadius: 4,
    padding: spacing.lg,
    gap: spacing.md,
  },
  aiCardText: { fontFamily: fonts.sansRegular, fontSize: 14, lineHeight: 22, color: colors.textPrimary },
  relatedRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  relatedChip: {
    borderRadius: radii.sm,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm + 2,
    backgroundColor: colors.accentSoft,
  },
  relatedChipText: { fontFamily: fonts.sansBold, fontSize: 11, color: colors.accent },

  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    borderRadius: radii.xl,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
    paddingVertical: spacing.sm,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  inputPlaceholder: { flex: 1, fontFamily: fonts.sansRegular, fontSize: 13, color: colors.textMuted },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: radii.md,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
});
