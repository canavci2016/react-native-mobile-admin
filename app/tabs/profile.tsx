import ScrollContainer from "@/components/containers/ScrollContainer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React from "react";
import { Text } from "react-native";

export default function ProfileScreen() {
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("role");
    router.replace("/login");
  };

  return (
    <ScrollContainer>
      <Text onPress={handleLogout}>Çıkış Yap</Text>
    </ScrollContainer>
  );
}
