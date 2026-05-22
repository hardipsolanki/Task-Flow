import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { RADIUS } from "../../theme/radius";
import { FONT_SIZE, FONT_WEIGHT } from "@/theme/typography";
import { TEXTS } from "@/constants/text";
import Ionicons from "@expo/vector-icons/Ionicons";

const Header = ({ isShowName = true }: { isShowName?: boolean }) => {
  return (
    <View>
      <View style={styles.container}>
        <View>
          <Text style={styles.userName}>TaskFlow</Text>
        </View>

        <View style={styles.rightSide}>
          {/* <TouchableOpacity style={styles.iconButton}> */}
          <Ionicons
            name="notifications-outline"
            size={24}
            color={COLORS.indigo}
          />
          {/* </TouchableOpacity> */}

          <TouchableOpacity style={styles.avatar}>
            <Text style={styles.avatarText}>AM</Text>
          </TouchableOpacity>
        </View>
      </View>
      {isShowName && (
        <View style={styles.user}>
          <Text style={[styles.greeting, { color: COLORS.black }]}>
            {TEXTS.HOME.greeting}
          </Text>
          <Text style={[styles.userName, { color: COLORS.black }]}>
            {TEXTS.HOME.userName}
          </Text>
        </View>
      )}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    paddingBottom: SPACING.md,
    borderColor: COLORS.border,
  },
  greeting: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
  userName: {
    fontSize: FONT_SIZE.xl,
    color: COLORS.indigo,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: 2,
  },
  rightSide: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  icon: {
    fontSize: 16,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.indigo,
  },
  avatarText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.bold,
    fontSize: FONT_SIZE.sm,
  },
  user: {
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
});
