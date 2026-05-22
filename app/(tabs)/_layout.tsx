import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { View, StyleSheet } from "react-native";

import { COLORS } from "@/theme/colors";

const TabIcon = ({
  focused,
  icon,
}: {
  focused: boolean;
  icon: keyof typeof Ionicons.glyphMap;
}) => {
  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.activeIconContainer,
      ]}
    >
      <Ionicons
        name={icon}
        size={22}
        color={focused ? COLORS.white : "#5B5B6A"}
      />
    </View>
  );
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: true,

        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: styles.tabBarLabel,

        tabBarActiveTintColor: "#635BFF",

        tabBarInactiveTintColor: "#5B5B6A",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",

          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon="home-outline"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="projects"
        options={{
          title: "Projects",

          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon="folder-outline"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="tasks"
        options={{
          title: "Tasks",

          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon="clipboard-outline"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",

          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon="chatbox-outline"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              icon="person"
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,

    paddingTop: 8,
    paddingBottom: 8,

    backgroundColor: COLORS.white,

    borderTopWidth: 0,

    elevation: 10,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: -2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 10,
  },

  tabBarLabel: {
    fontSize: 12,

    fontWeight: "500",

    marginTop: 4,
  },

  iconContainer: {
    width: 44,
    height: 44,

    borderRadius: 14,

    alignItems: "center",
    justifyContent: "center",
  },

  activeIconContainer: {
    backgroundColor: "#635BFF",
  },
});