import PrimaryButton from "@/components/buttons/PrimaryButton";
import ScrollContainer from "@/components/containers/ScrollContainer";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import { useSession } from "@/hooks/auth.ctx";
import { AdminApp_Company_getProfile } from "@/hooks/company/useCompanyGetProfileQuery";
import { useCompanyUpdateProfileMutation } from "@/hooks/company/useCompanyUpdateProfileMutation";
import { usePushNotification } from "@/hooks/usePushNotification";
import { useQuery } from "@apollo/client/react";
import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Check } from "@tamagui/lucide-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text } from "react-native";
import { Avatar, Checkbox, Input, Label, View } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";

type FormValues = {
  enableUserPackageSystem: boolean;
  name: string;
  userName: string;
  password: string;
  email: string;
};

export default function CompanyProfileScreen() {
  const router = useRouter();
  const [form, setForm] = useState<FormValues>({} as FormValues);
  const { updateCompanyProfile, loading: profileLoading } =
    useCompanyUpdateProfileMutation();
  const { signOut } = useSession();
  const { expoPushToken } = usePushNotification();

  const {
    data: companyData,
    loading: companyLoading,
    refetch,
  } = useQuery(AdminApp_Company_getProfile);

  useEffect(() => {
    if (companyData?.AdminApp_Company_getProfile) {
      const res = companyData.AdminApp_Company_getProfile;

      setForm({
        enableUserPackageSystem: res.enableUserPackageSystem,
        name: res.name,
        userName: res.userName,
        password: "",
        email: res.email,
      });
    }
  }, [companyData]);

  const handleLogout = async () => {
    await signOut();
    await AsyncStorage.removeItem("role");
    router.replace("/login");
  };

  const handleSubmit = () => {
    updateCompanyProfile({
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
      {(companyLoading || profileLoading) && <LoadingOverlay />}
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
          <Label>Şirket</Label>
          <Input
            onChange={(e) => setForm({ ...form, name: e.nativeEvent.text })}
            value={form.name}
            placeholder="Şirket Adı"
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
        <View
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginBlockEnd: 10,
            justifyContent: "flex-end",
          }}
        >
          <Checkbox
            id="enableUserPackageSystem"
            checked={form?.enableUserPackageSystem}
            onCheckedChange={(value: boolean) =>
              setForm({ ...form, enableUserPackageSystem: Boolean(value) })
            }
          >
            <Checkbox.Indicator>
              <Check />
            </Checkbox.Indicator>
          </Checkbox>

          <Label htmlFor={"enableUserPackageSystem"}>
            Paket sistemi kullanılsın
          </Label>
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
