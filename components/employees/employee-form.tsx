import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Input } from "tamagui";
import { Toast } from "toastify-react-native";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import { BasicErrorDisplay } from "../shared/basic-error";

type FormType = {
  id?: string;
  name?: string;
  lastName?: string;
  password?: string;
  email?: string;
  phone?: string;
  userName?: string;
};

const EmployeeForm = ({
  setIsOpen,
  refetch,
  mutation,
  defaultValues = null,
}: {
  setIsOpen: any;
  refetch: any;
  mutation: any;
  defaultValues?: any;
}) => {
  const [form, setForm] = useState<FormType>({} as FormType);

  useEffect(() => {
    if (defaultValues) {
      setForm({
        name: defaultValues?.name,
        email: defaultValues?.email,
        lastName: defaultValues?.lastName,
        password: defaultValues?.password,
        phone: defaultValues?.phone,
        userName: defaultValues?.userName,
      });
    }
  }, [defaultValues]);

  const [errors, setErrors] = useState<{ message: string }>({ message: "" });

  const validateForm = (): boolean => {
    const messages: string[] = [];

    if (!form.name || form.name.trim() === "") {
      messages.push("Ad alanı zorunludur");
    }

    if (!form.lastName || form.lastName.trim() === "") {
      messages.push("Soyad alanı zorunludur");
    }

    if (!defaultValues) {
      if (!form.password || form.password.trim() === "") {
        messages.push("Şifre alanı zorunludur");
      }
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

    mutation({
      variables: {
        id: defaultValues?.id,
        payload: form,
      },
      onCompleted() {
        Toast.success("Çalışan başarıyla kaydedildi.");

        Toast.show({
          type: "success",
          text1: "Çalışan başarıyla kaydedildi.",
          visibilityTime: 1000,
          onHide: () => {
            refetch();
            setIsOpen(false);
          },
        });
      },
      onError(error: any) {
        Toast.error(error.message);
      },
    });
  };

  return (
    <View style={{ width: "100%" }}>
      <BasicErrorDisplay error={errors} />
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Adı"
          defaultValue={form?.name}
          onChangeText={(e) =>
            setForm({
              ...form,
              name: e,
            })
          }
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Soyadı"
          defaultValue={form?.lastName}
          onChangeText={(e) =>
            setForm({
              ...form,
              lastName: e,
            })
          }
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Kullanıcı Adı"
          defaultValue={form?.userName}
          onChangeText={(e) =>
            setForm({
              ...form,
              userName: e,
            })
          }
        />
      </View>

      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="E-Posta (opsiyonel)"
          defaultValue={form?.email}
          onChangeText={(e) =>
            setForm({
              ...form,
              email: e,
            })
          }
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Şifre"
          secureTextEntry
          defaultValue={form?.password}
          onChangeText={(e) =>
            setForm({
              ...form,
              password: e,
            })
          }
        />
      </View>

      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Telefon (opsiyonel)"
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
        <ButtonWithoutFeedback onPress={handleSubmit} text="Kaydet" />
      </View>
    </View>
  );
};

export default EmployeeForm;
