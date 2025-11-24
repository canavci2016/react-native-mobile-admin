import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Input } from "tamagui";
import { Toast } from "toastify-react-native";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import MultipleDropdownInput from "../inputs/MultipleDropDownInput";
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

const UserForm = ({
  defaultValues = null,
  onSubmit,
  packages = [],
}: {
  defaultValues?: any;
  onSubmit: (payload: FormType) => void;
  packages: Record<string, any>[];
}) => {
  const [form, setForm] = useState<FormType>({} as FormType);
  const [errors, setErrors] = useState<{ message: string }>({ message: "" });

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

    if (!defaultValues) {
      if (!form.password || form.password.trim() === "") {
        messages.push("Şifre alanı zorunludur");
      }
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

      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <MultipleDropdownInput
          data={packages.map((pkg) => ({
            label: pkg.name,
            value: pkg.id,
          }))}
          selectedValues={
            defaultValues?.selectedPackages?.map(
              (p) => p.companyUserPackageId
            ) || []
          }
          onSelect={(val) => {
            console.log("selected values", val);
          }}
          label="Paketler"
        />
      </View>

      <View style={{ width: "100%" }}>
        <ButtonWithoutFeedback onPress={handleSubmit} text="Kaydet" />
      </View>
    </View>
  );
};

export default UserForm;
