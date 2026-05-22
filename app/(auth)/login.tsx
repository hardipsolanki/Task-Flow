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
import { useLogin } from "@/hooks/mutations/useLoginUser";
import { Login } from "@/types";
import Toast from "react-native-toast-message";
import { authServices } from "@/firebase/auth";

const LOGINScreen = () => {
  const router = useRouter();

  const { mutate, isPending } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Login>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: Login) => {
    mutate(data, {
      onSuccess: () => {
        console.log("Login successful");

        Toast.show({
          type: "success",
          text1: "Login successful",
        });

        router.replace(ROUTES_PATH.home);
      },

      onError: (error) => {
        Toast.show({
          type: "error",
          text1: error.message || "Login failed",
        });

        console.log(
          "Error while login user: ",
          error
        );
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.content}>
            <View style={styles.logoContainer}>
              <View style={styles.logoBox}>
                <Text style={styles.logoText}>
                  T
                </Text>
              </View>

              <Text style={styles.appName}>
                {TEXTS.LOGIN.appName}
              </Text>

              <Text style={styles.subtitle}>
                {TEXTS.LOGIN.subtitle}
              </Text>
            </View>

            <View style={styles.card}>
              <View style={styles.formContainer}>
                <Controller
                  control={control}
                  name="email"
                  rules={{
                    required:
                      TEXTS.LOGIN.emailRequired,
                  }}
                  render={({
                    field: {
                      onChange,
                      value,
                    },
                  }) => (
                    <Input
                      label={
                        TEXTS.LOGIN.emailLabel
                      }
                      placeholder={
                        TEXTS.LOGIN
                          .emailPlaceholder
                      }
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={value}
                      onChangeText={onChange}
                      error={
                        errors.email?.message
                      }
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="password"
                  rules={{
                    required:
                      TEXTS.LOGIN
                        .passwordRequired,
                  }}
                  render={({
                    field: {
                      onChange,
                      value,
                    },
                  }) => (
                    <View>
                      <View
                        style={
                          styles.passwordHeader
                        }
                      >
                        <Text
                          style={
                            styles.passwordLabel
                          }
                        >
                          {
                            TEXTS.LOGIN
                              .passwordLabel
                          }
                        </Text>

                        <Pressable>
                          <Text
                            style={
                              styles.linkText
                            }
                          >
                            {
                              TEXTS.LOGIN
                                .forgotPassword
                            }
                          </Text>
                        </Pressable>
                      </View>

                      <Input
                        placeholder={
                          TEXTS.LOGIN
                            .passwordPlaceholder
                        }
                        secureTextEntry
                        value={value}
                        onChangeText={onChange}
                        error={
                          errors.password
                            ?.message
                        }
                      />
                    </View>
                  )}
                />

                <Button
                  title={
                    TEXTS.LOGIN.buttonTitle
                  }
                  onPress={handleSubmit(
                    onSubmit
                  )}
                  loading={isPending}
                />

                <View
                  style={
                    styles.dividerContainer
                  }
                >
                  <View
                    style={styles.divider}
                  />

                  <Text
                    style={
                      styles.dividerText
                    }
                  >
                    {
                      TEXTS.LOGIN
                        .continueWith
                    }
                  </Text>

                  <View
                    style={styles.divider}
                  />
                </View>

                <View
                  style={
                    styles.socialButtonWrapper
                  }
                >
                  <SocialButton
                    title={
                      TEXTS.LOGIN
                        .googleButtonTitle
                    }
                    onPress={authServices.signInWithGoogle}
                  >
                    <GoogleImage
                      width={20}
                      height={20}
                    />
                  </SocialButton>
                </View>
              </View>
            </View>

            <View
              style={styles.footerContainer}
            >
              <Text style={styles.footerText}>
                {TEXTS.LOGIN.footerText}{" "}
                <Pressable
                  onPress={() =>
                    router.push(
                      ROUTES_PATH.auth
                        .SIGNUP
                    )
                  }
                >
                  <Text
                    style={styles.linkText}
                  >
                    {TEXTS.LOGIN.signUp}
                  </Text>
                </Pressable>
              </Text>
            </View>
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
  },

  content: {
    flex: 1,
    justifyContent: "center",

    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING["2xl"],
  },

  logoContainer: {
    alignItems: "center",

    marginBottom: SPACING["3xl"],
  },

  logoBox: {
    width: 64,
    height: 64,

    borderRadius: RADIUS.lg,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: COLORS.primary,

    marginBottom: SPACING.base,
  },

  logoText: {
    fontSize: 30,
    fontWeight: FONT_WEIGHT.bold,

    color: COLORS.white,
  },

  appName: {
    fontSize: 38,
    fontWeight: FONT_WEIGHT.bold,

    color: COLORS.primaryText,
  },

  subtitle: {
    marginTop: SPACING.xs,

    textAlign: "center",

    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.regular,

    color: COLORS.secondaryText,
  },

  card: {
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.white,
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

    marginVertical: SPACING.sm,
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

  socialButtonWrapper: {
    width: "100%",
  },

  footerContainer: {
    marginTop: SPACING["3xl"],

    alignItems: "center",
  },

  footerText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.regular,

    color: COLORS.secondaryText,
  },
});