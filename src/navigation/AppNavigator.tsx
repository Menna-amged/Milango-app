import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import React from "react";
import ExploreScreen from "../screens/ExploreScreen";
import RepositoriesScreen from "../screens/RepositoriesScreen";
import useThemeColors from "../hooks/useThemeColors";

const Tab = createMaterialTopTabNavigator();

export default function AppNavigator() {
  const theme = useThemeColors();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarScrollEnabled: false,
        tabBarItemStyle: {
          width: "auto",
          alignItems: "center",
          marginRight: 40,
          marginLeft: 10,
        },
        tabBarLabelStyle: {
          textAlign: "center",
          fontSize: 16,
        },
        tabBarIndicatorStyle: {
          backgroundColor: theme.main,
          height: 3,
          borderRadius: 2,
        },
        tabBarActiveTintColor: theme.secondary,
        tabBarInactiveTintColor: theme.gray,
        tabBarStyle: {
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
          backgroundColor: theme.cardBackground,
        },
      }}
    >
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Repositories" component={RepositoriesScreen} />
    </Tab.Navigator>
  );
}
