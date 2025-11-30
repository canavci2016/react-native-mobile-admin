import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Pagination = ({ defaultItemCount,itemCount,currentPage, onPageChange }:{ defaultItemCount: number; itemCount: number; currentPage: number; onPageChange: (page: number) => void; }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.navButton, currentPage === 1 && styles.disabledButton]}
        onPress={() => currentPage > 1 && onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <Text style={styles.navText}>‹ Önceki</Text>
      </TouchableOpacity>

      <View style={styles.pageList}></View>

      <TouchableOpacity
        style={[
          styles.navButton,
          defaultItemCount > itemCount && styles.disabledButton,
        ]}
        onPress={() =>
          defaultItemCount === itemCount && onPageChange(currentPage + 1)
        }
        disabled={defaultItemCount > itemCount}
      >
        <Text style={styles.navText}>Sonraki ›</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  pageList: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
  },
  pageButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginHorizontal: 3,
    borderRadius: 6,
    backgroundColor: "#f2f2f2",
  },
  activePage: {
    backgroundColor: "#007AFF",
  },
  pageText: {
    color: "#333",
    fontWeight: "500",
  },
  activeText: {
    color: "#fff",
  },
  navButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#ddd",
  },
  disabledButton: {
    backgroundColor: "#f0f0f0",
  },
  navText: {
    color: "#333",
    fontWeight: "600",
  },
});

export default Pagination;