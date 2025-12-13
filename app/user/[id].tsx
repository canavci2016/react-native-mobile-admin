import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import TextInput from "@/components/inputs/TextInput";
import { BasicErrorDisplay } from "@/components/shared/basic-error";
import { AdminApp_User_detail } from "@/hooks/admin/useAdminUserDetailQuery";
import { useCompanyUserUpdateMutation } from "@/hooks/company/useCompanyUserUpdateMutation";
import { useLazyQuery } from "@apollo/client/react";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
} from "react-native";
import { View } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";

type FormType = {
  id?: string;
  name?: string;
  lastName?: string;
  password?: string;
  email?: string;
  phone?: string;
  userName?: string;
};

export function Title({ children }: { children: React.ReactNode }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111",
  },
});

const NewAppointment = () => {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [
    getDetail,
    {
      data: userDetailData,
      loading: userDetailLoading,
      error: userDetailError,
    },
  ] = useLazyQuery(AdminApp_User_detail);

  useEffect(() => {
    if (params.id) {
      getDetail({ variables: { id: params.id } });
    }
  }, [params.id]);

  useEffect(() => {
    if (userDetailData?.AdminApp_User_detail) {
      setForm({
        id: userDetailData.AdminApp_User_detail.id,
        name: userDetailData.AdminApp_User_detail.name,
        lastName: userDetailData.AdminApp_User_detail.lastName,
        email: userDetailData.AdminApp_User_detail.email,
        phone: userDetailData.AdminApp_User_detail.phone,
        userName: userDetailData.AdminApp_User_detail.userName,
      });
    }
  }, [userDetailData]);

  const [form, setForm] = useState<FormType>({} as FormType);
  const [errors, setErrors] = useState<{ message: string }>({ message: "" });

  const { updateCompanyUser, loading } = useCompanyUserUpdateMutation();

  function onSubmit(payload: FormType) {
    const { id, ...payloadWithoutId } = payload;
    updateCompanyUser({
      variables: {
        userId: params?.id,
        payload: payloadWithoutId,
      },
      onCompleted() {
        Toast.show({
          type: "success",
          text1: "Müşteri başarıyla güncellendi.",
          visibilityTime: 1000,
          onHide: () => {
            router.back();
          },
        });
      },
      onError(error: any) {
        Toast.error(error.message);
      },
    });
  }

  const validateForm = (): boolean => {
    const messages: string[] = [];

    if (!form.name || form.name.trim() === "") {
      messages.push("Ad alanı zorunludur");
    }

    if (!form.lastName || form.lastName.trim() === "") {
      messages.push("Soyad alanı zorunludur");
    }

    if (!form.userName || form.userName.trim() === "") {
      messages.push("Kullanıcı Adı alanı zorunludur");
    }

    if (messages.length > 0) {
      setErrors({ message: messages.join(", ") });
      Toast.error(messages.join(", "));
      return false;
    }

    setErrors({ message: "" });
    return true;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      Toast.error("Lütfen tüm alanları doğru şekilde doldurun");
      return;
    }

    onSubmit(form);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={1}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <Container>
            <ToastManager />
            <BasicErrorDisplay error={errors} />

            {userDetailLoading && <LoadingOverlay />}

            <View style={{ width: "100%", alignItems: "center" }}>
              <Title> Müşteri Bilgileri Güncelle</Title>
            </View>

            <View style={{ width: "100%" }}>
              <TextInput
                placeholder="Adı"
                style={{ width: "100%" }}
                defaultValue={form?.name}
                onChangeText={(e) =>
                  setForm({
                    ...form,
                    name: e,
                  })
                }
              />
            </View>
            <View style={{ width: "100%" }}>
              <TextInput
                placeholder="Soyadı"
                style={{ width: "100%" }}
                defaultValue={form?.lastName}
                onChangeText={(e) =>
                  setForm({
                    ...form,
                    lastName: e,
                  })
                }
              />
            </View>
            <View style={{ width: "100%" }}>
              <TextInput
                placeholder="Kullanıcı Adı"
                style={{ width: "100%" }}
                defaultValue={form?.userName}
                onChangeText={(e) =>
                  setForm({
                    ...form,
                    userName: e,
                  })
                }
              />
            </View>

            <View style={{ width: "100%" }}>
              <TextInput
                placeholder="E-Posta (opsiyonel)"
                style={{ width: "100%" }}
                defaultValue={form?.email}
                onChangeText={(e) =>
                  setForm({
                    ...form,
                    email: e,
                  })
                }
              />
            </View>
            <View style={{ width: "100%" }}>
              <TextInput
                placeholder="Şifre"
                style={{ width: "100%" }}
                defaultValue={form?.password}
                secureTextEntry
                onChangeText={(e) =>
                  setForm({
                    ...form,
                    password: e,
                  })
                }
              />
            </View>

            <View style={{ width: "100%" }}>
              <TextInput
                placeholder="Telefon (opsiyonel)"
                style={{ width: "100%" }}
                defaultValue={form?.phone}
                onChangeText={(e) =>
                  setForm({
                    ...form,
                    phone: e,
                  })
                }
              />
            </View>

            <View style={{ width: "100%", marginBottom: 20 }}>
              <ButtonWithoutFeedback onPress={handleSubmit} text="Güncelle" />
            </View>
          </Container>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default NewAppointment;
