import { Check } from "@tamagui/lucide-icons";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { Checkbox, Input, Label } from "tamagui";
import { Toast } from "toastify-react-native";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import DropdownInput from "../inputs/DropDownInput";
import { BasicErrorDisplay } from "../shared/basic-error";

type expiresInType = "DAY" | "MONTH" | "YEAR";

type FormType = {
  id?: string;
  expiresInNumber: number;
  expiresInType: expiresInType;
  isActive: boolean;
  name: string;
  quota: number;
};

type FormErrors = {
  message: string;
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
  const [form, setForm] = useState<FormType>({
    expiresInType: "DAY",
  } as FormType);
  const [errors, setErrors] = useState<FormErrors>({});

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

      setForm(values);
    }
  }, [defaultValues]);

  const validateForm = (): boolean => {
    const messages: string[] = [];

    if (!form.name || form.name.trim() === "") {
      messages.push("Ad alanı zorunludur");
    }

    if (!form.quota || form.quota <= 0) {
      messages.push("Kullanım adeti 0'dan büyük olmalıdır");
    }

    if (!form.expiresInNumber || form.expiresInNumber <= 0) {
      messages.push("Period 0'dan büyük olmalıdır");
    }

    if (!form.expiresInType) {
      messages.push("Period tipi seçilmelidir");
    }

    setErrors({ message: messages.join(", ") });
    return messages.length === 0;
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
    setErrors((prev) => ({ ...prev, expiresInType: undefined }));
  }, []);

  return (
    <View style={{ width: "100%" }}>
      <BasicErrorDisplay error={errors} />
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Adı"
          defaultValue={form?.name}
          onChangeText={(e) => {
            setForm({
              ...form,
              name: e,
            });
            setErrors((prev) => ({ ...prev, name: undefined }));
          }}
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder="Kullanım adeti"
          keyboardType="numeric"
          defaultValue={form?.quota?.toString()}
          onChangeText={(value: string) => {
            setForm({
              ...form,
              quota: Number(value),
            });
            setErrors((prev) => ({ ...prev, quota: undefined }));
          }}
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 10 }}>
        <Input
          placeholder={
            ["MONTH", "YEAR"].includes(form?.expiresInType)
              ? "süre"
              : "Kaç gün geçerli"
          }
          keyboardType="numeric"
          defaultValue={form?.expiresInNumber?.toString()}
          onChangeText={(value: string) => {
            setForm({
              ...form,
              expiresInNumber: Number(value),
            });
            setErrors((prev) => ({ ...prev, expiresInNumber: undefined }));
          }}
        />
      </View>

      <View
        style={{
          width: "100%",
          marginBlockEnd: 10,
          display: ["MONTH", "YEAR"].includes(form?.expiresInType)
            ? "flex"
            : "none",
        }}
      >
        <DropdownInput
          data={selectItems}
          label="Period Tipi"
          val={form?.expiresInType}
          icon="calendar"
          setVal={handleSetVal}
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
        <ButtonWithoutFeedback onPress={handleSubmit} text="Kaydet" />
      </View>
    </View>
  );
};

export default PackageForm;
