import moment from "moment";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Input, Label } from "tamagui";
import { Toast } from "toastify-react-native";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import DateInput from "../inputs/DateInput";

type FormType = {
  id?: string;
  startDate: string;
  endDate: string;
  numberOfUsage: number;
};

const UserPackageForm = ({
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
      const values = {
        startDate: defaultValues.startDate,
        endDate: defaultValues.endDate,
        numberOfUsage: defaultValues.numberOfUsage,
      };

      setForm(values);
    }
  }, [defaultValues]);

  const handleSubmit = async () => {
    await mutation({
      variables: {
        packageId: defaultValues?.id,
        payload: {
          startDate: moment(form.startDate).format("YYYY-MM-DD"),
          endDate: moment(form.endDate).format("YYYY-MM-DD"),
          numberOfUsage: form.numberOfUsage,
        },
        user: defaultValues?.userId,
      },
      onCompleted() {
        Toast.success("Kullanıcı paketi başarıyla güncellendi");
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
        <Label>Başlangıç Tarihi</Label>
        <DateInput
          value={moment(form?.startDate).toDate()}
          onValueChange={(value: string) =>
            setForm({
              ...form,
              startDate: value,
            })
          }
        />
      </View>

      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Label>Bitiş Tarihi</Label>
        <DateInput
          value={moment(form?.endDate).toDate()}
          onValueChange={(value: string) =>
            setForm({
              ...form,
              endDate: value,
            })
          }
        />
      </View>

      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Label>Kullanım Hakkı</Label>
        <Input
          placeholder="Kullanım Hakkı"
          defaultValue={form?.numberOfUsage?.toString()}
          onChangeText={(value: string) =>
            setForm({
              ...form,
              numberOfUsage: Number(value),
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

export default UserPackageForm;
