import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { FONT_SIZE, FONT_WEIGHT } from "../../theme/typography";

type Props = {
  time: string;
  title: string;
  isLast?: boolean;
};

const TimelineItem = ({ time, title, isLast }: Props) => {
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <View style={styles.dot} />
        {!isLast && <View style={styles.line} />}
      </View>

      <View style={styles.content}>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
    </View>
  );
};

export default TimelineItem;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: SPACING.md,
  },
  left: {
    width: 18,
    alignItems: "center",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.indigo,
    marginTop: 4,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingLeft: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  time: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
  title: {
    marginTop: 2,
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryText,
    fontWeight: FONT_WEIGHT.semibold,
  },
});