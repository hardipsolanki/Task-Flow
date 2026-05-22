import { COLORS } from "@/theme/colors";
import { FONT_SIZE } from "@/theme/typography";
import { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

const Filter = ({item}: {item: string}) => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const isSelected = selectedFilter === item;

  return (
    <Pressable
      onPress={() => setSelectedFilter(item)}
      style={[styles.filterButton, isSelected && styles.activeFilterButton]}
    >
      <Text style={[styles.filterText, isSelected && styles.activeFilterText]}>
        {item}
      </Text>
    </Pressable>
  );
};

export default Filter;

const styles = StyleSheet.create({
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    // marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.grayBorder,
  },

  activeFilterButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: "500",
  },

  activeFilterText: {
    color: COLORS.white,
  },
});
