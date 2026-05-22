import React, { useState } from "react";

import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";

import { Controller, useForm } from "react-hook-form";

import Input from "@/components/common/Input";
import Button from "@/components/common/Button";

import { COLORS } from "@/theme/colors";
import { SPACING } from "@/theme/spacing";
import { FONT_SIZE } from "@/theme/typography";
import Header2 from "@/components/common/Header2";

const priorities = [
  {
    id: "1",
    label: "Low",
    color: "#16A34A",
  },
  {
    id: "2",
    label: "Medium",
    color: "#F59E0B",
  },
  {
    id: "3",
    label: "High",
    color: "#DC2626",
  },
];

const assignees = [
  {
    id: "1",
    initials: "RK",
    bg: "#D0E1FB",
    textColor: "#315B9A",
  },
];

interface FormData {
  title: string;
  description: string;
}

const AddTaskScreen = () => {
  const [selectedPriority, setSelectedPriority] = useState("Low");

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onSubmit = (data: FormData) => {
    console.log({
      ...data,
      priority: selectedPriority,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Header2 />
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Task Title */}
          <View style={styles.section}>
            <Controller
              control={control}
              name="title"
              rules={{
                required: "Task title is required",
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Task title *"
                  placeholder="e.g. Design login screen"
                  value={value}
                  onChangeText={onChange}
                  error={errors.title?.message}
                />
              )}
            />
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Controller
              control={control}
              name="description"
              rules={{
                required: "Description is required",
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Description"
                  placeholder="Add more details about this task..."
                  value={value}
                  onChangeText={onChange}
                  error={errors.description?.message}
                  multiline
                  inputStyle={styles.descriptionInput}
                />
              )}
            />
          </View>

          {/* Project */}
          <View style={styles.section}>
            <Text style={styles.label}>Project</Text>

            <Pressable style={styles.dropdownContainer}>
              <View style={styles.projectLeftContainer}>
                <View style={styles.projectDot} />

                <Text style={styles.projectText}>Marketing Campaign</Text>
              </View>

              <Feather
                name="chevron-down"
                size={18}
                color={COLORS.secondaryText}
              />
            </Pressable>
          </View>

          {/* Assignee */}
          <View style={styles.section}>
            <View style={styles.assigneeHeader}>
              <Text style={styles.label}>Assignee</Text>

              <Pressable>
                <Text style={styles.assignMeText}>Assign to me</Text>
              </Pressable>
            </View>

            <View style={styles.assigneeContainer}>
              {assignees.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    styles.avatar,
                    {
                      backgroundColor: item.bg,
                      marginLeft: index === 0 ? 0 : -8,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.avatarText,
                      {
                        color: item.textColor,
                      },
                    ]}
                  >
                    {item.initials}
                  </Text>
                </View>
              ))}

              <Pressable style={styles.addAssigneeButton}>
                <Ionicons name="add" size={18} color={COLORS.secondaryText} />
              </Pressable>
            </View>
          </View>

          {/* Priority */}
          <View style={styles.section}>
            <Text style={styles.label}>Priority</Text>

            <View style={styles.priorityContainer}>
              {priorities.map((item) => {
                const isSelected = selectedPriority === item.label;

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setSelectedPriority(item.label)}
                    style={[
                      styles.priorityButton,
                      isSelected && styles.selectedPriorityButton,
                    ]}
                  >
                    <View
                      style={[
                        styles.priorityDot,
                        {
                          backgroundColor: item.color,
                        },
                      ]}
                    />

                    <Text style={styles.priorityText}>{item.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Due Date */}
          <Pressable style={styles.actionCard}>
            <View style={styles.actionLeft}>
              <Feather name="calendar" size={18} color={COLORS.primaryText} />

              <Text style={styles.actionTitle}>Due date</Text>
            </View>

            <Text style={styles.actionValue}>Tomorrow, 10:00 AM</Text>
          </Pressable>

          {/* Attachment */}
          <Pressable style={styles.attachmentCard}>
            <View style={styles.actionLeft}>
              <Feather
                name="paperclip"
                size={18}
                color={COLORS.secondaryText}
              />

              <Text style={styles.attachmentText}>Add attachment</Text>
            </View>
          </Pressable>
        </ScrollView>

        {/* Bottom Button */}
        <View style={styles.bottomContainer}>
          <Button title="Add Task" onPress={handleSubmit(onSubmit)} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddTaskScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: 120,
  },

  section: {
    marginBottom: SPACING.lg,
  },

  label: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "500",
    color: COLORS.primaryText,
    marginBottom: SPACING.sm,
  },

  descriptionInput: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: 14,
  },

  dropdownContainer: {
    height: 52,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
    borderRadius: 14,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  projectLeftContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  projectDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#C2410C",
    marginRight: 10,
  },

  projectText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryText,
    fontWeight: "500",
  },

  assigneeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  assignMeText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    fontWeight: "600",
  },

  assigneeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  avatarText: {
    fontSize: 11,
    fontWeight: "700",
  },

  addAssigneeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: COLORS.lightPurple,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  priorityContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  priorityButton: {
    flex: 1,
    height: 46,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  selectedPriorityButton: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },

  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  priorityText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryText,
    fontWeight: "500",
  },

  actionCard: {
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
    borderRadius: 14,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },

  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  actionTitle: {
    marginLeft: 10,
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryText,
    fontWeight: "500",
  },

  actionValue: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
  },

  attachmentCard: {
    height: 56,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.grayBorder,
    borderRadius: 14,
    paddingHorizontal: SPACING.md,
    justifyContent: "center",
  },

  attachmentText: {
    marginLeft: 10,
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
  },

  bottomContainer: {
    position: "absolute",
    left: SPACING.lg,
    right: SPACING.lg,
    bottom: 20,
  },
});
