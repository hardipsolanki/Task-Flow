// app/signup.tsx

import React from "react";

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

import { Ionicons } from "@expo/vector-icons";

import { Controller, useForm } from "react-hook-form";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

import { COLORS } from "@/theme/colors";
import { FONT_SIZE, FONT_WEIGHT } from "@/theme/typography";
import { RADIUS } from "@/theme/radius";
import { SPACING } from "@/theme/spacing";
import { TEXTS } from "@/constants/text";
import { useRouter } from "expo-router";
import { ROUTES_PATH } from "@/constants";
import { SignupFormData } from "@/types";
import { useSignUp } from "@/hooks/mutations/useCreateUser";
import Toast from "react-native-toast-message";

const SignupScreen = () => {
  const router = useRouter();
  const { mutate, isPending } = useSignUp();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignupFormData>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const acceptTerms = watch("acceptTerms");
  const password = watch("password");

  const onSubmit = (data: SignupFormData) => {
    const { acceptTerms, confirmPassword, ...rest } = data;
    mutate(rest, {
      onSuccess: (data) => {
        Toast.show({
          type: "success",
          text1: "Signup successful",
        })
        router.push(ROUTES_PATH.auth.LOGIN);
      },
      onError: (error) => {
        Toast.show({
          type: "error",
          text1: error.message || "Signup failed",
        })
        console.log("Error while signup user: ", error);
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <StatusBar barStyle="dark-content" />
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <Pressable style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.primaryText} />
          </Pressable>

          <View style={styles.headerContainer}>
            <Text style={styles.title}>{TEXTS.SIGNUP.title}</Text>

            <Text style={styles.subtitle}>{TEXTS.SIGNUP.subtitle}</Text>
          </View>

          <View style={styles.formContainer}>
            <Controller
              control={control}
              name="fullName"
              rules={{
                required: TEXTS.SIGNUP.fullNameRequired,
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label={TEXTS.SIGNUP.fullNameLabel}
                  placeholder={TEXTS.SIGNUP.fullNamePlaceholder}
                  value={value}
                  onChangeText={onChange}
                  error={errors.fullName?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              rules={{
                required: TEXTS.SIGNUP.emailRequired,
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label={TEXTS.SIGNUP.emailLabel}
                  placeholder={TEXTS.SIGNUP.emailPlaceholder}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={value}
                  onChangeText={onChange}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              rules={{
                required: TEXTS.SIGNUP.passwordRequired,
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label={TEXTS.SIGNUP.passwordLabel}
                  placeholder={TEXTS.SIGNUP.passwordPlaceholder}
                  secureTextEntry
                  value={value}
                  onChangeText={onChange}
                  error={errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              rules={{
                required: TEXTS.SIGNUP.confirmPasswordRequired,
                validate: (value) =>
                  value === password || "Passwords do not match",
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  label={TEXTS.SIGNUP.confirmPasswordLabel}
                  placeholder={TEXTS.SIGNUP.confirmPasswordPlaceholder}
                  secureTextEntry
                  value={value}
                  onChangeText={onChange}
                  error={errors.confirmPassword?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="acceptTerms"
              rules={{
                validate: (value) =>
                  value || "Please accept terms and conditions",
              }}
              render={({ field: { value, onChange } }) => (
                <>
                  <Pressable
                    style={styles.checkboxContainer}
                    onPress={() => onChange(!value)}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        value && styles.checkboxSelected,
                      ]}
                    >
                      {value && (
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color={COLORS.white}
                        />
                      )}
                    </View>

                    <Text style={styles.termsText}>
                      {TEXTS.SIGNUP.termsText}{" "}
                      <Text style={styles.linkText}>
                        {TEXTS.SIGNUP.termsOfService}
                      </Text>{" "}
                      and{" "}
                      <Text style={styles.linkText}>
                        {TEXTS.SIGNUP.privacyPolicy}
                      </Text>
                    </Text>
                  </Pressable>

                  {errors.acceptTerms && (
                    <Text style={styles.errorText}>
                      {errors.acceptTerms.message}
                    </Text>
                  )}
                </>
              )}
            />

            <Button
              title={TEXTS.SIGNUP.buttonTitle}
              onPress={handleSubmit(onSubmit)}
              loading={isPending}
            />
          </View>
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              {TEXTS.SIGNUP.footerText}{" "}
              <Pressable onPress={() => router.push(ROUTES_PATH.auth.LOGIN)}>
                <Text style={styles.linkText}>{TEXTS.SIGNUP.signIn}</Text>
              </Pressable>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
  },

  backButton: {
    marginTop: SPACING.sm,
    alignSelf: "flex-start",
  },

  headerContainer: {
    marginTop: SPACING["2xl"],
    gap: SPACING.xs,
  },

  title: {
    fontSize: FONT_SIZE["3xl"],
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primaryText,
  },

  subtitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.regular,
    color: COLORS.secondaryText,
  },

  formContainer: {
    marginTop: SPACING["2xl"],
    gap: SPACING.lg,
  },

  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },

  checkbox: {
    width: 22,
    height: 22,

    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: COLORS.white,
  },

  checkboxSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  termsText: {
    flex: 1,

    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.regular,

    color: COLORS.secondaryText,
  },

  linkText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.medium,
  },

  footerContainer: {
    // marginTop: "auto",
    paddingTop: SPACING["3xl"],
    alignItems: "center",
  },

  footerText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.regular,
    color: COLORS.secondaryText,
  },

  errorText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.regular,
    color: COLORS.error,
  },
});
