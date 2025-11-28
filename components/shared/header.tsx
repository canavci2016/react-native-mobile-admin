import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable } from "react-native";

export default function Header() {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push("/profile")}
      style={{
        padding: 8,
        marginLeft: "auto",
        marginBottom: 10,
      }}
    >
      <Ionicons name="person" size={24} />
    </Pressable>
  );
}
