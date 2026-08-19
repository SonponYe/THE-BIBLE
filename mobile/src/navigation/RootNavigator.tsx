import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { CustomTabBar } from "./CustomTabBar";
import type { RootTabParamList } from "./types";
import { HomeScreen } from "../screens/HomeScreen";
import { ReaderScreen } from "../screens/ReaderScreen";
import { ThesaurusScreen } from "../screens/ThesaurusScreen";
import { AIContextScreen } from "../screens/AIContextScreen";

const Tab = createBottomTabNavigator<RootTabParamList>();

export function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Reader" component={ReaderScreen} />
      <Tab.Screen name="Thesaurus" component={ThesaurusScreen} />
      <Tab.Screen name="AIContext" component={AIContextScreen} />
    </Tab.Navigator>
  );
}
