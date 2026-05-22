import React, { useState } from "react";

import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { COLORS } from "@/theme/colors";
import { SPACING } from "@/theme/spacing";
import { FONT_SIZE } from "@/theme/typography";
import { SafeAreaView } from "react-native-safe-area-context";
import StatsCards from "@/components/home/StatsCards";
import Button from "@/components/common/Button";
import { TEXTS } from "@/constants/text";
import { useLogout } from "@/hooks/mutations/useLogout";
import Toast from "react-native-toast-message";
import { useRouter } from "expo-router";
import { ROUTES_PATH } from "@/constants";

const statsData = [
  {
    id: "1",
    value: "12",
    label: "Open Tasks",
    color: COLORS.primary,
  },
  {
    id: "2",
    value: "3",
    label: "Projects",
    color: COLORS.primary,
  },
  {
    id: "3",
    value: "47",
    label: "Done",
    color: COLORS.success,
  },
];

const settingsData = [
  {
    id: "1",
    title: "Edit Profile",
    icon: "user",
  },
  {
    id: "2",
    title: "Change Password",
    icon: "lock",
  },
];

const ProfileScreen = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const router = useRouter();
  const { mutate, isPending } = useLogout();
  const renderSettingItem = (item: (typeof settingsData)[0]) => {
    return (
      <Pressable key={item.id} style={styles.settingItem}>
        <View style={styles.settingLeft}>
          <Feather
            name={item.icon as any}
            size={16}
            color={COLORS.primaryText}
          />

          <Text style={styles.settingText}>{item.title}</Text>
        </View>

        <Feather name="chevron-right" size={18} color={COLORS.secondaryText} />
      </Pressable>
    );
  };

  const logoutHandler = () => {
    mutate(undefined, {
      onSuccess: () => {
        Toast.show({
          type: "success",
          text1: "Logout successful",
        });
        router.replace(ROUTES_PATH.auth.LOGIN);
      },
      onError: (error) => {
        console.log("Error while logout user: ", error);
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />
      <View style={styles.mainContainer}>
        {/* Profile Section */}
        <View style={styles.profileContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AM</Text>
          </View>

          <Text style={styles.userName}>Arjun Mehta</Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>Admin</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <StatsCards data={statsData} />
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {TEXTS.PROFILE.accountSettings}
          </Text>

          <View style={styles.card}>{settingsData.map(renderSettingItem)}</View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{TEXTS.PROFILE.preferences}</Text>

          <View style={styles.card}>
            {/* Dark Mode */}
            <View style={styles.preferenceItem}>
              <View style={styles.settingLeft}>
                <Ionicons
                  name="moon-outline"
                  size={16}
                  color={COLORS.primaryText}
                />

                <Text style={styles.settingText}>{TEXTS.PROFILE.darkMode}</Text>
              </View>

              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                thumbColor={COLORS.white}
                trackColor={{
                  false: COLORS.lightGray,
                  true: COLORS.primary,
                }}
              />
            </View>

            {/* Language */}
            <Pressable style={styles.preferenceItem}>
              <View style={styles.settingLeft}>
                <MaterialCommunityIcons
                  name="web"
                  size={16}
                  color={COLORS.primaryText}
                />

                <Text style={styles.settingText}>{TEXTS.PROFILE.language}</Text>
              </View>

              <View style={styles.languageContainer}>
                <Text style={styles.languageText}>
                  {TEXTS.PROFILE.selectedLanguage}
                </Text>

                <Feather
                  name="chevron-down"
                  size={16}
                  color={COLORS.secondaryText}
                />
              </View>
            </Pressable>
          </View>
        </View>

        {/* Logout Button */}
        <Pressable
          onPress={logoutHandler}
          disabled={isPending}
          style={styles.logoutButton}
        >
          <MaterialCommunityIcons name="logout" size={18} color={COLORS.red} />

          <Text style={styles.logoutText}>Sign out</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  mainContainer: {
    paddingHorizontal: SPACING.lg,
  },

  profileContainer: {
    alignItems: "center",
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "700",
  },

  userName: {
    marginTop: SPACING.md,
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.primaryText,
  },

  roleBadge: {
    marginTop: SPACING.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: COLORS.lightGray,
  },

  roleText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: "500",
  },

  statsContainer: {
    marginTop: SPACING.md,
  },

  statCard: {
    flex: 1,
    height: 78,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
  },

  statValue: {
    fontSize: 22,
    fontWeight: "700",
  },

  statLabel: {
    marginTop: 4,
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
  },

  section: {
    marginTop: SPACING.lg,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.secondaryText,
    letterSpacing: 1,
    marginBottom: SPACING.md,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
    overflow: "hidden",
  },

  settingItem: {
    height: 45,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },

  preferenceItem: {
    height: 45,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },

  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  settingText: {
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryText,
    fontWeight: "500",
  },

  languageContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  languageText: {
    marginRight: 4,
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryText,
    fontWeight: "500",
  },

  logoutButton: {
    marginTop: SPACING["3xl"],
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#FFB4AB",
    backgroundColor: "#FFF8F7",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutText: {
    marginLeft: 8,
    color: COLORS.red,
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
  },
});
