import React from "react";
import { View, Text, StyleSheet } from "react-native";
import TimelineItem  from "./TimelineItem";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { FONT_SIZE, FONT_WEIGHT } from "../../theme/typography";

type Item = {
  time: string;
  title: string;
};

type Props = {
  title: string;
  items: Item[];
};

const UpcomingTodaySection = ({ title, items }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.list}>
        {items.map((item, index) => (
          <TimelineItem
            key={index}
            time={item.time}
            title={item.title}
            isLast={index === items.length - 1}
          />
        ))}
      </View>
    </View>
  );
};

export default UpcomingTodaySection;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING["2xl"],
    paddingBottom: SPACING["3xl"],
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primaryText,
  },
  list: {
    marginTop: SPACING.sm,
  },
});