import React, { useMemo, useState } from "react";

import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  Feather,
  Ionicons,
} from "@expo/vector-icons";

import { COLORS } from "@/theme/colors";
import { SPACING } from "@/theme/spacing";
import { FONT_SIZE } from "@/theme/typography";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/common/Header";

const todayTasks = [
  {
    id: "1",
    title: "Fix API authentication bug",
    project: "Backend API v2",
    due: "Due Today",
    priority: "High",
    priorityColor: "#DC2626",
    priorityBg: "#FEE2E2",
    dotColor: "#DC2626",
    completed: false,
  },
  {
    id: "2",
    title: "Update onboarding screens",
    project: "App Redesign",
    due: "Due Today",
    priority: "Med",
    priorityColor: "#D97706",
    priorityBg: "#FEF3C7",
    dotColor: "#D97706",
    completed: false,
  },
  {
    id: "3",
    title: "Write API docs for v1",
    project: "Completed",
    due: "9am",
    priority: "Done",
    priorityColor: "#15803D",
    priorityBg: "#DCFCE7",
    dotColor: "#16A34A",
    completed: true,
  },
];

const tomorrowTasks = [
  {
    id: "4",
    title: "Design system audit",
    project: "Design System",
    due: "Due Tomorrow",
    priority: "Med",
    priorityColor: "#D97706",
    priorityBg: "#FEF3C7",
    dotColor: "#D97706",
    completed: false,
  },
  {
    id: "5",
    title: "Review pull request #42",
    project: "Backend API v2",
    due: "Due Tomorrow",
    priority: "Low",
    priorityColor: "#15803D",
    priorityBg: "#DCFCE7",
    dotColor: "#16A34A",
    completed: false,
  },
];

const MyTasksScreen = () => {
  const [completedTasks, setCompletedTasks] =
    useState(["3"]);

  const toggleTask = (id: string) => {
    setCompletedTasks((prev) => {
      if (prev.includes(id)) {
        return prev.filter(
          (item) => item !== id
        );
      }

      return [...prev, id];
    });
  };

  const renderTaskCard = (
    item: (typeof todayTasks)[0]
  ) => {
    const isCompleted =
      completedTasks.includes(item.id);

    return (
      <Pressable
        style={[
          styles.taskCard,
          isCompleted &&
            styles.completedTaskCard,
        ]}
      >
        {/* Checkbox */}
        <Pressable
          onPress={() =>
            toggleTask(item.id)
          }
          style={[
            styles.checkbox,
            isCompleted &&
              styles.checkedCheckbox,
          ]}
        >
          {isCompleted && (
            <Ionicons
              name="checkmark"
              size={12}
              color={COLORS.white}
            />
          )}
        </Pressable>

        {/* Content */}
        <View style={styles.taskContent}>
          <View
            style={styles.titleRow}
          >
            <View
              style={styles.titleContainer}
            >
              <View
                style={[
                  styles.taskDot,
                  {
                    backgroundColor:
                      item.dotColor,
                  },
                ]}
              />

              <Text
                style={[
                  styles.taskTitle,
                  isCompleted &&
                    styles.completedTaskTitle,
                ]}
              >
                {item.title}
              </Text>
            </View>

            <View
              style={[
                styles.priorityBadge,
                {
                  backgroundColor:
                    item.priorityBg,
                },
              ]}
            >
              <Text
                style={[
                  styles.priorityText,
                  {
                    color:
                      item.priorityColor,
                  },
                ]}
              >
                {item.priority}
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.taskSubtitle,
              isCompleted &&
                styles.completedSubtitle,
            ]}
          >
            {item.project} — {item.due}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor={COLORS.white}
        barStyle="dark-content"
      />
      <Header isShowName={false} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>
            My Tasks
          </Text>

          <Text
            style={styles.headerSubtitle}
          >
            Manage your workflow and
            deadlines
          </Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            style={styles.filterButton}
          >
            <Feather
              name="sliders"
              size={14}
              color={
                COLORS.secondaryText
              }
            />

            <Text
              style={styles.filterText}
            >
              Filter
            </Text>
          </Pressable>

          <Pressable
            style={styles.addButton}
          >
            <Ionicons
              name="add"
              size={20}
              color={COLORS.white}
            />
          </Pressable>
        </View>
      </View>

      <FlatList
        showsVerticalScrollIndicator={
          false
        }
        data={tomorrowTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          renderTaskCard(item)
        }
        contentContainerStyle={
          styles.listContent
        }
        ListHeaderComponent={
          <>
            {/* Today Section */}
            <View style={styles.section}>
              <View
                style={styles.sectionHeader}
              >
                <Text
                  style={
                    styles.sectionTitle
                  }
                >
                  TODAY — 3 TASKS
                </Text>

                <View
                  style={styles.line}
                />
              </View>

              {todayTasks.map((item) => (
                <View
                  key={item.id}
                  style={
                    styles.taskSpacing
                  }
                >
                  {renderTaskCard(item)}
                </View>
              ))}
            </View>

            {/* Tomorrow Header */}
            <View style={styles.section}>
              <View
                style={styles.sectionHeader}
              >
                <Text
                  style={
                    styles.sectionTitle
                  }
                >
                  TOMORROW — 2 TASKS
                </Text>

                <View
                  style={styles.line}
                />
              </View>
            </View>
          </>
        }
      />
    </SafeAreaView>
  );
};

export default MyTasksScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.primaryText,
  },

  headerSubtitle: {
    marginTop: 2,
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },

  filterButton: {
    height: 34,
    borderRadius: 10,
    backgroundColor: "#F4F4F5",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    marginRight: 10,
  },

  filterText: {
    marginLeft: 4,
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: "500",
  },

  addButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: 120,
  },

  section: {
    marginBottom: SPACING.lg,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.secondaryText,
    letterSpacing: 1,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginLeft: SPACING.sm,
  },

  taskSpacing: {
    marginBottom: SPACING.md,
  },

  taskCard: {
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
    borderRadius: 16,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: COLORS.white,
  },

  completedTaskCard: {
    backgroundColor: "#FAFAFA",
  },

  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },

  checkedCheckbox: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  taskContent: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  titleContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: SPACING.sm,
  },

  taskDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 8,
  },

  taskTitle: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    fontWeight: "600",
    color: COLORS.primaryText,
  },

  completedTaskTitle: {
    textDecorationLine:
      "line-through",
    color: COLORS.secondaryText,
  },

  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  priorityText: {
    fontSize: 10,
    fontWeight: "600",
  },

  taskSubtitle: {
    marginTop: 6,
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
  },

  completedSubtitle: {
    color: "#A1A1AA",
  },
});