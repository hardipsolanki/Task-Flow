import { COLORS } from "@/theme/colors";
import { SPACING } from "@/theme/spacing";
import { FONT_SIZE } from "@/theme/typography";
import { Pressable, StyleSheet, Text, View } from "react-native";

const ProjectCard = ({ item }: any) => {
  return (
    <Pressable style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <Text style={styles.projectTitle}>{item.title}</Text>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: item.statusBg,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color: item.statusColor,
              },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBackground}>
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${item.progress}%`,
              backgroundColor: item.progressColor,
            },
          ]}
        />
      </View>

      {/* Footer */}
      <View style={styles.cardFooter}>
        <Text style={styles.progressText}>{item.progress}% completed</Text>

        <View style={styles.avatarContainer}>
          {item.avatars.map((avatar: string, index: number) => (
            <View
              key={index}
              style={[
                styles.avatar,
                {
                  marginLeft: index === 0 ? 0 : -8,
                },
              ]}
            >
              <Text style={styles.avatarText}>{avatar}</Text>
            </View>
          ))}

          <Text style={styles.moreText}>+1</Text>
        </View>
      </View>
    </Pressable>
  );
};

export default ProjectCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  projectTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primaryText,
    marginRight: SPACING.sm,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },

  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },

  progressBarBackground: {
    height: 6,
    backgroundColor: "#E9E9EA",
    borderRadius: 20,
    marginTop: SPACING.md,
    overflow: "hidden",
  },

  progressBarFill: {
    height: "100%",
    borderRadius: 20,
  },

  cardFooter: {
    marginTop: SPACING.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  progressText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
  },

  avatarContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E7D9D3",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },

  avatarText: {
    fontSize: 9,
    fontWeight: "700",
    color: COLORS.darkBrown,
  },

  moreText: {
    marginLeft: 6,
    fontSize: 11,
    color: COLORS.secondaryText,
    fontWeight: "600",
  },
});
