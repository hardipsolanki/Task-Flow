import Header2 from "@/components/common/Header2";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

import { COLORS } from "@/theme/colors";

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

import { Controller, useForm } from "react-hook-form";
import { colorOptions } from "@/data/colorData";
import { SPACING } from "@/theme/spacing";
import { FONT_SIZE } from "@/theme/typography";
import { TEXTS } from "@/constants/text";

const members = [
  {
    id: "1",
    initials: "RK",
    bg: "#D0E1FB",
    textColor: "#4A6FA5",
  },
  {
    id: "2",
    initials: "SL",
    bg: "#FFDBCC",
    textColor: "#B45309",
  },
];

interface FormData {
  projectName: string;
  description: string;
}

const CreateProjectScreen = () => {
  const [selectedColor, setSelectedColor] = useState("#3525CD");

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      projectName: "",
      description: "",
    },
  });

  const onSubmit = (data: FormData) => {
    const payload = {
      ...data,
      selectedColor,
    };

    console.log("PROJECT DATA :", payload);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor={COLORS.backgroundLight}
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Header2 />
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}

          <View style={styles.section}>
            <Controller
              control={control}
              name="projectName"
              rules={{
                required: TEXTS.CREATE_PROJECT.projectNameRequired,
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label={TEXTS.CREATE_PROJECT.projectNameLabel}
                  placeholder={TEXTS.CREATE_PROJECT.projectNamePlaceholder}
                  value={value}
                  onChangeText={onChange}
                  error={errors.projectName?.message}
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
                required: TEXTS.CREATE_PROJECT.descriptionRequired,
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label={TEXTS.CREATE_PROJECT.descriptionLabel}
                  placeholder={TEXTS.CREATE_PROJECT.descriptionPlaceholder}
                  value={value}
                  onChangeText={onChange}
                  error={errors.description?.message}
                  multiline
                  inputStyle={styles.descriptionInput}
                />
              )}
            />
          </View>

          {/* Color Tag */}
          <View style={styles.section}>
            <Text style={styles.label}>Color tag</Text>

            <View style={styles.colorContainer}>
              {colorOptions.map((item) => {
                const isSelected = selectedColor === item;

                return (
                  <Pressable
                    key={item}
                    onPress={() => setSelectedColor(item)}
                    style={[
                      styles.colorWrapper,
                      isSelected && styles.selectedColorWrapper,
                    ]}
                  >
                    <View
                      style={[
                        styles.colorCircle,
                        {
                          backgroundColor: item,
                        },
                      ]}
                    />
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Due Date */}
          <View style={styles.section}>
            <Text style={styles.label}>Due date</Text>

            <Pressable style={styles.dateContainer}>
              <Text style={styles.calendarIcon}>📅</Text>

              <Text style={styles.datePlaceholder}>Select date</Text>
            </Pressable>
          </View>

          {/* Invite Members */}
          <View style={styles.section}>
            <Text style={styles.label}>Invite members</Text>

            <View style={styles.membersContainer}>
              {members.map((member) => (
                <View
                  key={member.id}
                  style={[
                    styles.memberCircle,
                    {
                      backgroundColor: member.bg,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.memberText,
                      {
                        color: member.textColor,
                      },
                    ]}
                  >
                    {member.initials}
                  </Text>
                </View>
              ))}

              <Pressable style={styles.addMemberButton}>
                <Text style={styles.addMemberText}>＋</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Button */}
        <View style={styles.bottomContainer}>
          <Button title="Create Project" onPress={handleSubmit(onSubmit)} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateProjectScreen;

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
  },

  section: {
    marginBottom: SPACING.lg,
  },

  label: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "500",
    color: COLORS.secondaryText,
    marginBottom: SPACING.sm,
  },

  required: {
    color: COLORS.error,
  },

  descriptionInput: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: 16,
  },

  colorContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  colorWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  selectedColorWrapper: {
    borderWidth: 2,
    borderColor: COLORS.white,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },

  colorCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },

  dateContainer: {
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  calendarIcon: {
    fontSize: 16,
    marginRight: 10,
  },

  datePlaceholder: {
    fontSize: 15,
    color: COLORS.secondaryText,
  },

  membersContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  memberCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
    marginRight: -8,
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  memberText: {
    fontSize: 12,
    fontWeight: "700",
  },

  addMemberButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: COLORS.lightPurple,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
    backgroundColor: COLORS.white,
  },

  addMemberText: {
    fontSize: 18,
    color: COLORS.secondaryText,
    fontWeight: "400",
  },

  bottomContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
});
