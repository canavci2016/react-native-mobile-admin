import { Check } from "@tamagui/lucide-icons";
import React, { useState } from "react";
import { View } from "react-native";
import { Button, Checkbox, Input, Label } from "tamagui";
import { Toast } from "toastify-react-native";
import SelectInput from "../inputs/SelectInput";

type expiresInType = "DAY" | "MONTH" | "YEAR";

type FormType = {
  expiresInNumber: number;
  expiresInType: expiresInType;
  isActive: boolean;
  name: string;
  quota: number;
};

const AddNewPackageForm = ({
  setIsOpen,
  refetch,
  addCompanyUserPackage,
}: {
  setIsOpen: any;
  refetch: any;
  addCompanyUserPackage: any;
}) => {
  const [form, setForm] = useState<FormType>({} as FormType);

  const selectItems = [
    {
      label: "Günlük",
      value: "DAY",
    },
    {
      label: "Aylık",
      value: "MONTH",
    },
    {
      label: "Yıllık",
      value: "YEAR",
    },
  ];

  const handleSubmit = () => {
    console.log(form);
    addCompanyUserPackage({
      variables: {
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
          placeholder="Period"
          onChangeText={(value: string) =>
            setForm({
              ...form,
              expiresInNumber: Number(value),
            })
          }
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Kota"
          onChangeText={(value: string) =>
            setForm({
              ...form,
              quota: Number(value),
            })
          }
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <SelectInput
          options={selectItems}
          label="Period Tipi"
          setVal={(value: string) =>
            setForm({
              ...form,
              expiresInType: value as expiresInType,
            })
          }
          val={form?.expiresInType}
          labelKey="label"
          valueKey="value"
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
        }}
      >
        <Checkbox
          id="active"
          onCheckedChange={(value: boolean) =>
            setForm({ ...form, isActive: Boolean(value) })
          }
        >
          <Checkbox.Indicator>
            <Check />
          </Checkbox.Indicator>
        </Checkbox>

        <Label htmlFor={"active"}>Aktif/Pasif</Label>
      </View>
      <View style={{ width: "100%" }}>
        <Button onPress={handleSubmit}>Kaydet</Button>
      </View>
    </View>
  );
};

export default AddNewPackageForm;
