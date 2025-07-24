import { BlurView } from "expo-blur";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export default function LoadingOverlay() {
  return (
    <BlurView
      intensity={100}
      tint="light"
      style={[StyleSheet.absoluteFill, { zIndex: 999 }]}
    >
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
