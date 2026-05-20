// app/LOGIN.tsx

import React from "react";

import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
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
import SocialButton from "@/components/common/SocialButton";
import GoogleImage from "@/assets/svg/Google";

type LOGINFormData = {
  email: string;
  password: string;
};

const LOGINScreen = () => {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LOGINFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LOGINFormData) => {
    console.log(data);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.logoContainer}>
            <View style={styles.logoBox}>
              <Text style={styles.logoText}>T</Text>
            </View>

            <Text style={styles.appName}>{TEXTS.LOGIN.appName}</Text>

            <Text style={styles.subtitle}>{TEXTS.LOGIN.subtitle}</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.formContainer}>
              <Controller
                control={control}
                name="email"
                rules={{
                  required: TEXTS.LOGIN.emailRequired,
                }}
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={TEXTS.LOGIN.emailLabel}
                    placeholder={TEXTS.LOGIN.emailPlaceholder}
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
                  required: TEXTS.LOGIN.passwordRequired,
                }}
                render={({ field: { onChange, value } }) => (
                  <View>
                    <View style={styles.passwordHeader}>
                      <Text style={styles.passwordLabel}>
                        {TEXTS.LOGIN.passwordLabel}
                      </Text>

                      <Pressable>
                        <Text style={styles.linkText}>
                          {TEXTS.LOGIN.forgotPassword}
                        </Text>
                      </Pressable>
                    </View>

                    <Input
                      placeholder={TEXTS.LOGIN.passwordPlaceholder}
                      secureTextEntry
                      value={value}
                      onChangeText={onChange}
                      error={errors.password?.message}
                    />
                  </View>
                )}
              />

              <Button
                title={TEXTS.LOGIN.buttonTitle}
                onPress={handleSubmit(onSubmit)}
              />

              <View style={styles.dividerContainer}>
                <View style={styles.divider} />

                <Text style={styles.dividerText}>
                  {TEXTS.LOGIN.continueWith}
                </Text>

                <View style={styles.divider} />
              </View>
              <SocialButton
                title={TEXTS.LOGIN.googleButtonTitle}
                onPress={() => {}}
              >
                <GoogleImage style={{height: 20, width: 20}} />
              </SocialButton>
            </View>
          </View>

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              {TEXTS.LOGIN.footerText}{" "}
              <Pressable onPress={() => router.push(ROUTES_PATH.auth.SIGNUP)}>
                <Text style={styles.linkText}>{TEXTS.LOGIN.signUp}</Text>
              </Pressable>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LOGINScreen;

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
    justifyContent: "center",
    paddingBottom: SPACING["2xl"],
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: SPACING["2xl"],
  },

  logoBox: {
    width: 56,
    height: 56,

    borderRadius: RADIUS.md,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: COLORS.primary,

    marginBottom: SPACING.base,
  },

  logoText: {
    fontSize: 28,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.white,
  },

  appName: {
    fontSize: 40,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primaryText,
  },

  subtitle: {
    marginTop: SPACING.xs,

    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.regular,

    color: COLORS.secondaryText,
  },

  card: {
    // borderWidth: 1,
    // borderColor: COLORS.border,

    borderRadius: RADIUS.lg,

    // backgroundColor: COLORS.white,

    padding: SPACING.lg,
  },

  formContainer: {
    gap: SPACING.lg,
  },

  passwordHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    marginBottom: SPACING.xs,
  },

  passwordLabel: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.primaryText,
  },

  linkText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",

    gap: SPACING.md,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },

  dividerText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.secondaryText,
  },

  googleButton: {
    height: 55,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    gap: SPACING.md,

    borderWidth: 1,
    borderColor: COLORS.border,

    borderRadius: RADIUS.sm,

    backgroundColor: COLORS.white,
  },



  footerContainer: {
    marginTop: SPACING["2xl"],
    alignItems: "center",
  },

  footerText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.regular,
    color: COLORS.secondaryText,
  },
});
