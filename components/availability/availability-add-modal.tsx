import { useCompanyEmployeeAvailabilityAddMutation } from "@/hooks/company/useCompanyEmployeeAvailabilityAddMutation";
import { useEmployeeEmployeeAvailabilityAddMutation } from "@/hooks/employee/useEmployeeEmployeeAvailabilityAddMutation";
import useUserRole from "@/hooks/useUserRole";
import { X } from "@tamagui/lucide-icons";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Button, Dialog } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import DateInput from "../inputs/DateInput";
import DropdownInput from "../inputs/DropDownInput";
import TextInput from "../inputs/TextInput";
import TimeInput from "../inputs/TimeInput";

function roundToQuarter(date: Date) {
  const m = moment(date);
  const minutes = m.minutes();
  const remainder = minutes % 15;
  if (remainder !== 0) {
    m.add(15 - remainder, "minutes");
  }
  m.seconds(0).milliseconds(0);
  return m.toDate();
}

export default function AvailabilityAddModal({
  employees,
  refetch,
  selectedDate,
}: {
  employees: any;
  refetch: any;
  selectedDate: any;
}) {
  const { isCompany } = useUserRole();
  const [isOpen, setIsOpen] = useState(false);
  const [availableDate, setAvailableDate] = useState(moment().toDate());
  const [employee, setEmployee] = useState("");
  const [startTime, setStartTime] = useState(() =>
    roundToQuarter(moment().toDate())
  );
  const [endTime, setEndTime] = useState(() =>
    roundToQuarter(moment().add(1, "hour").toDate())
  );
  const [capacity, setCapacity] = useState(1);

  useEffect(() => {
    if (selectedDate) {
      setAvailableDate(moment(selectedDate, "YYYY-MM-DD").toDate());
    }
  }, [selectedDate]);

  const { addCompanyAvailability } =
    useCompanyEmployeeAvailabilityAddMutation();

  const { addEmployeeAvailability } =
    useEmployeeEmployeeAvailabilityAddMutation();

  const handleSubmit = () => {
    if (!employee) {
      Toast.error("Lütfen çalışan seçiniz");
      return;
    }

    if (!availableDate) {
      Toast.error("Lütfen tarih seçiniz");
      return;
    }

    if (!startTime) {
      Toast.error("Lütfen başlangıç saati seçiniz");
      return;
    }

    if (!endTime) {
      Toast.error("Lütfen bitiş saati seçiniz");
      return;
    }

    if (capacity <= 0) {
      Toast.error("Kişi adeti en az 1 olmalıdır");
      return;
    }

    isCompany
      ? addCompanyAvailability({
          variables: {
            payload: {
              availableDate: moment(availableDate).format("YYYY-MM-DD"),
              employeeId: employee,
              startTime: moment(startTime).format("HH:mm"),
              endTime: moment(endTime).format("HH:mm"),
              capacity: parseInt(capacity.toString()),
            },
          },
          onCompleted() {
            Toast.success("İşlem başarıyla gerçekleşti");
            refetch();
            setIsOpen(false);
          },
          onError(e) {
            Toast.error("İşlem sırasında bir hata oluştu: " + e.message);
          },
        })
      : addEmployeeAvailability({
          variables: {
            payload: {
              availableDate: moment(availableDate).format("YYYY-MM-DD"),
              startTime: moment(startTime).format("HH:mm"),
              endTime: moment(endTime).format("HH:mm"),
              capacity: parseInt(capacity.toString()),
            },
          },
          onCompleted() {
            Toast.success("İşlem başarıyla gerçekleşti");
            refetch();
            setIsOpen(false);
          },
          onError(e) {
            Toast.error(
              "İşlem sırasında bir hata oluştu lütfen tekrar deneyin"
            );
          },
        });
  };
  return (
    <View style={{ width: "100%" }}>
      <ToastManager />

      <Dialog modal open={isOpen}>
        <Dialog.Trigger asChild onPress={() => setIsOpen(true)}>
          <ButtonWithoutFeedback text="Yeni Ekle" />
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay
            asChild
            key="overlay"
            animateOnly={["transform", "opacity"]}
            animation={[
              "quicker",
              {
                opacity: {
                  overshootClamping: true,
                },
              },
            ]}
            enterStyle={{ opacity: 0 }}
            exitStyle={{ opacity: 0 }}
          />
          <Dialog.Content
            bordered
            elevate
            key="content"
            animateOnly={["transform", "opacity"]}
            width={"90%"}
            animation={[
              "quicker",
              {
                opacity: {
                  overshootClamping: true,
                },
              },
            ]}
            enterStyle={{ x: 0, y: 20, opacity: 0 }}
            exitStyle={{ x: 0, y: 10, opacity: 0, scale: 0.95 }}
            gap="$4"
          >
            <Dialog.Title fontSize={18}>Müsaitlik Ekle</Dialog.Title>
            <Dialog.Close asChild>
              <Button
                position="absolute"
                size="$2"
                circular
                icon={<X />}
                style={{ right: -4, top: -4 }}
                onPress={() => setIsOpen(false)}
              />
            </Dialog.Close>
            <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <DropdownInput
                data={employees.map((us) => ({
                  label: us.fullName,
                  value: us.id,
                }))}
                label="Çalışanlar"
                val={employee}
                setVal={setEmployee}
              />
              <DateInput
                value={availableDate}
                onValueChange={(e: any) => setAvailableDate(e)}
                label="Tarih"
              />
              <TextInput
                value={capacity.toString()}
                onChangeText={(e: any) => setCapacity(e)}
                label="Kişi adeti"
              />
              <TimeInput
                value={startTime}
                onValueChange={(e: any) => setStartTime(e)}
                label="Başlangıç Saati"
              />
              <TimeInput
                value={endTime}
                onValueChange={(e: any) => setEndTime(e)}
                label="Bitiş Saati"
              />
              <ButtonWithoutFeedback onPress={handleSubmit} text="Kaydet" />
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
}
