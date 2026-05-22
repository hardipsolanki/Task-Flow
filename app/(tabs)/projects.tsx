import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "@/theme/colors";
import { SPACING } from "@/theme/spacing";
import { FONT_SIZE } from "@/theme/typography";
import { SafeAreaView } from "react-native-safe-area-context";
import ProjectCard from "@/components/project/ProjectCard";
import Filter from "@/components/project/Filter";

const FILTERS = ["All", "Active", "Completed", "Archived", "On Track"];

const PROJECTS = [
  {
    id: "1",
    title: "Mobile App Redesign",
    progress: 68,
    status: "On Track",
    progressColor: "#6C63FF",
    statusBg: "#DDF8EA",
    statusColor: "#0F9D58",
    avatars: ["RK", "SL"],
  },
  {
    id: "2",
    title: "Design System",
    progress: 85,
    status: "Active",
    progressColor: "#0F7B53",
    statusBg: "#DDF8EA",
    statusColor: "#0F9D58",
    avatars: ["RK"],
  },
  {
    id: "3",
    title: "Backend API v2",
    progress: 42,
    status: "At Risk",
    progressColor: "#C2410C",
    statusBg: "#FFE5D9",
    statusColor: "#EA580C",
    avatars: ["JS"],
  },
];

const Projects = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Projects</Text>

        <Pressable style={styles.addButton}>
          <Ionicons name="add" size={22} color={COLORS.white} />
        </Pressable>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={COLORS.secondaryText} />

        <TextInput
          placeholder="Search projects..."
          placeholderTextColor={COLORS.secondaryText}
          style={styles.searchInput}
        />
      </View>
      <View style={styles.filterWrapper}>
        <FlatList
          data={FILTERS}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterListContent}
          ItemSeparatorComponent={() => <View style={{ width: SPACING.sm }} />}
          renderItem={({ item }) => <Filter item={item} />}
        />
      </View>

      {/* Projects */}
      <FlatList
        data={PROJECTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProjectCard item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          <Pressable style={styles.createProjectCard}>
            <View style={styles.createIcon}>
              <Ionicons name="add" size={18} color={COLORS.lightPurple} />
            </View>

            <Text style={styles.createProjectText}>Create New Project</Text>
          </Pressable>
        }
      />
    </SafeAreaView>
  );
};

export default Projects;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.primaryText,
  },

  addButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",

    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },

  searchContainer: {
    height: 48,
    marginTop: SPACING.lg,
    marginHorizontal: SPACING.lg,
    borderRadius: 12,
    backgroundColor: "#F1F1F2",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
  },

  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    color: COLORS.primaryText,
    fontSize: FONT_SIZE.sm,
  },

  filterContainer: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    paddingBottom: 4,
  },

  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: 120,
  },

  createProjectCard: {
    height: 92,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: COLORS.lightPurple,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: SPACING.sm,
  },

  createIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.lightPurple,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  createProjectText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.lightPurple,
    fontWeight: "600",
  },
  filterWrapper: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },

  filterListContent: {
    paddingHorizontal: SPACING.lg,
    paddingRight: SPACING.xl,
  },
});
