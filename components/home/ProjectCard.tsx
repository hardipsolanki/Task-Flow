import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { FONT_SIZE, FONT_WEIGHT } from "../../theme/typography";
import { RADIUS } from "../../theme/radius";

type Props = {
  title: string;
  tag: string;
  tagColor: "green" | "orange" | "blue" | "red";
  progressLabel: string;
  progress: number;
  members: string[];
};

const tagColors = {
  green: COLORS.green,
  orange: COLORS.orange,
  blue: COLORS.indigo,
  red: COLORS.red,
};

const ProjectCard = ({
  title,
  tag,
  tagColor,
  progressLabel,
  progress,
  members,
}: Props) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          <View
            style={[
              styles.tag,
              { backgroundColor: `${tagColors[tagColor]}20` },
            ]}
          >
            <Text style={[styles.tagText, { color: tagColors[tagColor] }]}>
              {tag}
            </Text>
          </View>
        </View>

        <View style={styles.members}>
          {members.map((member, index) => (
            <View
              key={index}
              style={[
                styles.memberBubble,
                {
                  marginLeft: index === 0 ? 0 : -8,
                  zIndex: members.length - index,
                },
              ]}
            >
              <Text style={styles.memberText}>{member}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.progressRow}>
        <Text style={styles.progressLabel}>{progressLabel}</Text>
        <Text style={styles.progressPercent}>
          {Math.round(progress * 100)}%
        </Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
};

export default ProjectCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: {
    fontSize: FONT_SIZE.md,
    color: COLORS.primaryText,
    fontWeight: FONT_WEIGHT.semibold,
  },
  tag: {
    alignSelf: "flex-start",
    marginTop: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  tagText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.bold,
  },
  members: {
    flexDirection: "row",
    alignItems: "center",
  },
  memberBubble: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.white,
  },
  memberText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: FONT_WEIGHT.bold,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.md,
  },
  progressLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
  progressPercent: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
  progressBar: {
    marginTop: SPACING.xs,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#EAEAF4",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: COLORS.indigo,
  },
});
