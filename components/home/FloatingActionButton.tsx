import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { FONT_SIZE, FONT_WEIGHT } from "../../theme/typography";

const FloatingActionButton = ({onPress}: {onPress: () => void}) => {
  return (
    <TouchableOpacity onPress={onPress}
    style={styles.fab}>
      <Text style={styles.plus}>+</Text>
    </TouchableOpacity>
  );
};

export default FloatingActionButton;

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 16,
    bottom: 20,
    width: 54,
    height: 54,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.indigo,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 12,
    elevation: 8,
  },
  plus: {
    color: COLORS.white,
    fontSize: FONT_SIZE["3xl"],
    lineHeight: 34,
    fontWeight: FONT_WEIGHT.medium,
  },
});