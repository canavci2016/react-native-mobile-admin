import PrimaryButton from "@/components/buttons/PrimaryButton";
import ScrollContainer from "@/components/containers/ScrollContainer";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import { useSession } from "@/hooks/auth.ctx";
import { AdminApp_Employee_getProfile } from "@/hooks/employee/useEmployeeGetProfileQuery";
import { useEmployeeUpdateProfileMutation } from "@/hooks/employee/useEmployeeUpdateProfileMutation";
import { usePushNotification } from "@/hooks/usePushNotification";
import { useQuery } from "@apollo/client/react";
import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text } from "react-native";
import { Avatar, Input, Label, View } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";

type FormValues = {
  name: string;
  lastName: string;
  userName: string;
  password: string;
  email: string;
};

export default function EmployeeProfileScreen() {
  const router = useRouter();
  const [form, setForm] = useState<FormValues>({} as FormValues);
  const { updateEmployeeProfile, loading: profileLoading } =
    useEmployeeUpdateProfileMutation();
  const { signOut } = useSession();
  const { expoPushToken } = usePushNotification();

  const {
    data: employeeData,
    loading: employeeLoading,
    refetch,
  } = useQuery(AdminApp_Employee_getProfile);

  useEffect(() => {
    if (employeeData?.AdminApp_Employee_getProfile) {
      const res = employeeData.AdminApp_Employee_getProfile;

      setForm({
        name: res.name,
        lastName: res.lastName,
        userName: res.userName,
        password: "",
        email: res.email,
      });
    }
  }, [employeeData]);

  const handleLogout = async () => {
    await signOut();
    await AsyncStorage.removeItem("role");
    router.replace("/login");
  };

  const handleSubmit = () => {
    updateEmployeeProfile({
      variables: {
        payload: form,
      },
      onCompleted() {
        Toast.success("Profil başarıyla güncellendi.");
        refetch();
      },
      onError(error: any) {
        Toast.error(error.message);
      },
    });
  };

  return (
    <ScrollContainer>
      {(employeeLoading || profileLoading) && <LoadingOverlay />}
      <ToastManager />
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
            {form?.name?.slice(0, 1)?.toUpperCase()}
          </Text>
        </Avatar>
        <Text style={{ fontWeight: 700, fontSize: 20, marginVertical: 16 }}>
          {form?.name}
        </Text>
        <Text style={{ fontSize: 14, color: "#8a8a8aff" }}>
          {form?.userName}
        </Text>
      </View>
      <View
        style={{
          width: "100%",
          display: "flex",
          gap: 10,
          flexDirection: "column",
          marginBlockStart: 20,
        }}
      >
        <View>
          <Label>Ad</Label>
          <Input
            onChange={(e) => setForm({ ...form, name: e.nativeEvent.text })}
            value={form.name}
            placeholder="Ad"
          />
        </View>

        <View>
          <Label>Soyad</Label>
          <Input
            onChange={(e) => setForm({ ...form, lastName: e.nativeEvent.text })}
            value={form.lastName}
            placeholder="Soyad"
          />
        </View>

        <View>
          <Label>Kullanıcı Adı</Label>
          <Input
            onChange={(e) => setForm({ ...form, userName: e.nativeEvent.text })}
            value={form.userName}
            placeholder="Kullanıcı Adı"
          />
        </View>

        <View>
          <Label>Email</Label>
          <Input
            onChange={(e) => setForm({ ...form, email: e.nativeEvent.text })}
            value={form.email}
            placeholder="Email"
          />
        </View>
        <View>
          <Label>Şifre</Label>
          <Input
            secureTextEntry
            onChange={(e) => setForm({ ...form, password: e.nativeEvent.text })}
            value={form.password}
            placeholder="Şifre"
          />
        </View>

        <View>
          <PrimaryButton onPress={handleSubmit} text="Kaydet" />
        </View>
      </View>

      <View
        onPress={handleLogout}
        style={{
          flex: 1,
          flexDirection: "row",
          justifyContent: "center",
          gap: 10,
          marginTop: 50,
          paddingBottom: 20,
        }}
      >
        <AntDesign name="logout" size={24} color="black" />
        <Text>Çıkış Yap</Text>
      </View>
      <View>
        <Label>Token : </Label>
        <Text>{expoPushToken}</Text>
      </View>
    </ScrollContainer>
  );
}
