import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, fonts, radii, spacing } from "../theme";
import { HomeIcon, OpenBookIcon, SearchIcon, SparkleIcon, type IconProps } from "../components/icons";

const ICONS: Record<string, (props: IconProps) => React.JSX.Element> = {
  Home: HomeIcon,
  Reader: OpenBookIcon,
  Thesaurus: SearchIcon,
  AIContext: SparkleIcon,
};

const LABELS: Record<string, string> = {
  Home: "Home",
  Reader: "Reader",
  Thesaurus: "Thesaurus",
  AIContext: "AI Search",
};

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        { paddingBottom: Math.max(insets.bottom, spacing.md) },
      ]}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const Icon = ICONS[route.name] ?? HomeIcon;
        const color = focused ? colors.accent : colors.textMuted;

        return (
          <Pressable
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={styles.item}
            accessibilityRole="button"
            accessibilityState={focused ? { selected: true } : {}}
          >
            <View
              style={[
                styles.iconPill,
                { backgroundColor: focused ? colors.accentSoft2 : "transparent" },
              ]}
            >
              <Icon size={20} color={color} strokeWidth={focused ? 2.1 : 1.8} />
            </View>
            <Text
              style={[
                styles.label,
                {
                  color,
                  fontFamily: focused ? fonts.sansExtraBold : fonts.sansSemiBold,
                },
              ]}
            >
              {LABELS[route.name]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: colors.surface1,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
    paddingTop: spacing.sm,
  },
  item: {
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    minWidth: 56,
  },
  iconPill: {
    width: 40,
    height: 26,
    borderRadius: radii.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 10,
    letterSpacing: 0.2,
  },
});
