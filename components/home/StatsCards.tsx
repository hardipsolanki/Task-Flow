import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { FONT_SIZE, FONT_WEIGHT } from "../../theme/typography";
import { RADIUS } from "../../theme/radius";

type Stat = {
  value: string;
  label: string;
};

type Props = {
  data: Stat[];
};

const StatsCards = ({ data }: Props) => {
  return (
    <View style={styles.container}>
      {data.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
};

export default StatsCards;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.task,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    alignItems: "center",
  },
  value: {
    fontSize: FONT_SIZE.xl,
    color: COLORS.primaryText,
    fontWeight: FONT_WEIGHT.bold,
  },
  label: {
    marginTop: 2,
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
});
