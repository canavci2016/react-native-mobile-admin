import ScrollContainer from "@/components/containers/ScrollContainer";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import { useCompanyGetProfileQuery } from "@/hooks/company/useCompanyGetProfileQuery";
import { useEmployeeGetProfileQuery } from "@/hooks/employee/useEmployeeGetProfileQuery";
import useUserRole from "@/hooks/useUserRole";
import { Company } from "@/interfaces/Company";
import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text } from "react-native";
import { Avatar, View } from "tamagui";

export default function ProfileScreen() {
  const [profileInfo, setProfileInfo] = useState<Company>();
  const { isCompany, isLoading } = useUserRole();
  const router = useRouter();

  const {
    getCompanyProfile,
    data: companyData,
    loading: companyLoading,
  } = useCompanyGetProfileQuery();
  const {
    getEmployeeProfile,
    data: employeeData,
    loading: employeeLoading,
  } = useEmployeeGetProfileQuery();

  useEffect(() => {
    if (!isLoading) {
      isCompany ? getCompanyProfile() : getEmployeeProfile();
    }
  }, [isCompany, isLoading]);

  useEffect(() => {
    if (companyData) {
      setProfileInfo(companyData);
    }

    if (employeeData) {
      setProfileInfo(employeeData);
    }
  }, [companyData, employeeData]);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("role");
    router.replace("/login");
  };

  return (
    <ScrollContainer>
      {(employeeLoading || companyLoading) && <LoadingOverlay />}
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 20,
        }}
      >
        <Avatar circular size="$6" style={{ backgroundColor: "#FBF5DE" }}>
          <Text
            style={{
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            {profileInfo?.name.slice(0, 1).toUpperCase()}
          </Text>
        </Avatar>
        <Text style={{ fontWeight: 700, fontSize: 20, marginVertical: 16 }}>
          {profileInfo?.name}
        </Text>
        <Text style={{ fontSize: 14, color: "#8a8a8aff" }}>
          {profileInfo?.userName}
        </Text>
      </View>
      <View
        onPress={handleLogout}
        style={{
          flex: 1,
          flexDirection: "row",
          gap: 10,
          marginTop: 30,
          borderBottomWidth: 1,
          borderBottomColor: "#DDDDDD",
          paddingBottom: 20,
        }}
      >
        <AntDesign name="logout" size={24} color="black" />
        <Text>Çıkış Yap</Text>
      </View>
    </ScrollContainer>
  );
}
