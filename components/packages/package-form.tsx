import { Check } from "@tamagui/lucide-icons";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { Button, Checkbox, Input, Label } from "tamagui";
import { Toast } from "toastify-react-native";
import SelectInput from "../inputs/SelectInput";

type expiresInType = "DAY" | "MONTH" | "YEAR";

type FormType = {
  id?: string;
  expiresInNumber: number;
  expiresInType: expiresInType;
  isActive: boolean;
  name: string;
  quota: number;
};

const PackageForm = ({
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

  const selectItems = useMemo(
    () => [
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
    ],
    []
  );

  useEffect(() => {
    if (defaultValues) {
      const values = {
        expiresInNumber: defaultValues.expiresInNumber,
        expiresInType: selectItems?.find(
          (x) => x.value == defaultValues?.expiresInType
        )?.value as expiresInType,
        isActive: defaultValues.isActive,
        name: defaultValues.name,
        quota: defaultValues.quota,
      };
      console.log("-------------------------");
      console.log(defaultValues);
      console.log("-------------------------");

      console.log(values);
      setForm(values);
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

  const handleSetVal = useCallback((value: string) => {
    setForm((prev) => ({
      ...prev,
      expiresInType: value as expiresInType,
    }));
  }, []);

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
          placeholder="Period"
          defaultValue={form?.expiresInNumber?.toString()}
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
          defaultValue={form?.quota?.toString()}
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
          setVal={handleSetVal}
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
          checked={form?.isActive}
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

export default PackageForm;
