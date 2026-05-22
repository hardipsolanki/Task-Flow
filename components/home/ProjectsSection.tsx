import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import ProjectCard from "./ProjectCard";
import { SPACING } from "@/theme/spacing";
import { FONT_SIZE, FONT_WEIGHT } from "@/theme/typography";
import { COLORS } from "@/theme/colors";

type Project = {
  title: string;
  tag: string;
  tagColor: "green" | "orange" | "blue" | "red";
  progressLabel: string;
  progress: number;
  members: string[];
};

type Props = {
  title: string;
  seeAll: string;
  projects: Project[];
};

 const ProjectsSection = ({ title, seeAll, projects }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>{seeAll}</Text>
        </TouchableOpacity>
      </View>

      {projects.map((item, index) => (
        <ProjectCard key={index} {...item} />
      ))}
    </View>
  );
};

export default ProjectsSection;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING["2xl"],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primaryText,
  },
  seeAll: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.semibold,
  },
});