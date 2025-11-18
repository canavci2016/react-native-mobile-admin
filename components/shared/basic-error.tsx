import { Text, View } from "react-native";

export function BasicErrorDisplay({ error }: { error: any }) {
  return (
    <>
      {error && (
        <View style={{ marginBottom: 20, width: "100%" }}>
          <Text style={{ color: "red", textAlign: "left" }}>
            {error.message}
          </Text>
        </View>
      )}
    </>
  );
}
