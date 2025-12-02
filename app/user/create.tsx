import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import Container from "@/components/containers/Container";
import DropdownInput from "@/components/inputs/DropDownInput";
import TextInput from "@/components/inputs/TextInput";
import { BasicErrorDisplay } from "@/components/shared/basic-error";
import { useCompanyUserAddMutation } from "@/hooks/company/useCompanyUserAddMutation";
import { useCompanyUserPackageAttachMutation } from "@/hooks/company/useCompanyUserPackageAttachMutation";
import { useCompanyUserPackageListQuery } from "@/hooks/company/useCompanyUserPackageListQuery";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
} from "react-native";
import { Label, View } from "tamagui";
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

const CreateUser = () => {
  const router = useRouter();
  const [form, setForm] = useState<FormType>({} as FormType);
  const [errors, setErrors] = useState<{ message: string }>({ message: "" });
  const [selectedPackage, setSelectedPackage] = useState("");

  const {
    data: packages,
    refetch: packageRefetch,
    error: packageError,
  } = useCompanyUserPackageListQuery();
  const { attachPackage } = useCompanyUserPackageAttachMutation();

  const { addCompanyUser, loading, error, data } = useCompanyUserAddMutation();

  function onAssignPackage(id: string, userId: string) {
    attachPackage({
      variables: {
        payload: { id: id, userId: userId },
      },
      onCompleted() {
        Toast.show({
          type: "success",
          text1: "Müşteri başarıyla oluşturuldu.",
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

  function onSubmit(payload: any) {
    addCompanyUser({
      variables: {
        payload,
      },
      onCompleted(res) {
        const id: string = res?.AdminApp_Company_User_add?.id;

        if (selectedPackage) {
          onAssignPackage(selectedPackage, id);
        } else {
          Toast.show({
            type: "success",
            text1: "Müşteri başarıyla oluşturuldu.",
            visibilityTime: 1000,
            onHide: () => {
              router.back();
            },
          });
        }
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

  const updatedPackages = [];
  if (Array.isArray(packages)) {
    updatedPackages.push(
      ...packages.map((pkg) => ({
        label: pkg.name,
        value: pkg.id,
      }))
    );
  }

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

            <View style={{ width: "100%", alignItems: "center" }}>
              <Title>Yeni Müşteri Oluştur</Title>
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

            <View style={{ width: "100%" }}>
              <Label>Paketler</Label>
              <DropdownInput
                data={updatedPackages}
                label={""}
                val={selectedPackage}
                setVal={setSelectedPackage}
                icon={"user"}
              />
            </View>

            <View style={{ width: "100%", marginBlockEnd: 20 }}>
              <ButtonWithoutFeedback
                onPress={handleSubmit}
                text="Müşteri Oluştur"
              />
            </View>
          </Container>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default CreateUser;
