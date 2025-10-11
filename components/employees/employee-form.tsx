import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Input } from "tamagui";
import { Toast } from "toastify-react-native";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";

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
  console.log(defaultValues);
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

  const handleSubmit = () => {
    mutation({
      variables: {
        id: defaultValues?.id,
        payload: form,
      },
      onCompleted() {
        refetch();
        setIsOpen(false);
      },
      onError(error: any) {
        Toast.error(error.message);
      },
    });
  };

  return (
    <View style={{ width: "100%" }}>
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
          placeholder="E-Posta"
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
          placeholder="Telefon"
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

      <View style={{ width: "100%" }}>
        <ButtonWithoutFeedback onPress={handleSubmit} text="Kaydet" />
      </View>
    </View>
  );
};

export default EmployeeForm;
