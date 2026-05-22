import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { RADIUS } from "../../theme/radius";
import { FONT_SIZE, FONT_WEIGHT } from "@/theme/typography";
import { TEXTS } from "@/constants/text";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";

const Header2 = () => {
    const router = useRouter();
  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.iconButton}
         onPress={() => router.back()}>
        <Ionicons name="arrow-back-outline" size={SPACING.xl} color={COLORS.indigo} />
        </TouchableOpacity>
        <Text style={styles.userName}>TaskFlow</Text>
    </View>
  );
};

export default Header2;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    paddingBottom: SPACING.md,
    borderColor: COLORS.border,
  },
 
  userName: {
    fontSize: FONT_SIZE.xl,
    color: COLORS.indigo,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: 2,
    marginLeft: SPACING.lg
  },
  iconButton: {
    marginLeft: SPACING.md,
  },
 
});
