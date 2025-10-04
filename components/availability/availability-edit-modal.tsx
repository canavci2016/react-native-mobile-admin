import { useCompanyEmployeeAvailabilityUpdateMutation } from "@/hooks/company/useCompanyEmployeeAvailabilityUpdateMutation";
import { useEmployeeEmployeeAvailabilityUpdateMutation } from "@/hooks/employee/useEmployeeEmployeeAvailabilityUpdateMutation";
import useUserRole from "@/hooks/useUserRole";
import { PenSquare, X } from "@tamagui/lucide-icons";
import moment from "moment";
import React, { useState } from "react";
import { View } from "react-native";
import { Button, Dialog } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import TextInput from "../inputs/TextInput";
import TimeInput from "../inputs/TimeInput";

export default function AvailabilityEditModal({
  selecteItem,
  refetch,
}: {
  selecteItem: any;
  refetch: any;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const { isCompany } = useUserRole();
  const [capacity, setCapacity] = useState(selecteItem.capacity);
  //   const [startTime, setStartTime] = useState(
  //     moment(selecteItem.startTime, "HH:mm:ss").toDate()
  //   );
  const [endTime, setEndTime] = useState(
    moment(selecteItem.endTime, "HH:mm:ss").toDate()
  );

  const { updateCompanyAvailability } =
    useCompanyEmployeeAvailabilityUpdateMutation();

  const { updateEmployeeAvailability } =
    useEmployeeEmployeeAvailabilityUpdateMutation();

  const handleSubmit = () => {
    const payload = {
      //   startTime: moment(startTime).format("HH:mm"),
      endTime: moment(endTime).format("HH:mm"),
      capacity,
    };

    isCompany
      ? updateCompanyAvailability({
          variables: {
            id: selecteItem?.id,
            payload,
          },
          onCompleted() {
            Toast.success("Güncelleme işlemi başarıyla gerçekleşti");
            refetch();
            setIsOpen(false);
          },
          onError() {
            Toast.error(
              "İşlem sırasında bir hata oluştu lütfen tekrar deneyin"
            );
          },
        })
      : updateEmployeeAvailability({
          variables: {
            id: selecteItem?.id,
            payload,
          },
          onCompleted() {
            Toast.success("Güncelleme işlemi başarıyla gerçekleşti");
            refetch();
            setIsOpen(false);
          },
          onError() {
            Toast.error(
              "İşlem sırasında bir hata oluştu lütfen tekrar deneyin"
            );
          },
        });
  };
  return (
    <View>
      <ToastManager />

      <Dialog modal open={isOpen}>
        <Dialog.Trigger asChild onPress={() => setIsOpen(true)}>
          <PenSquare size={20} color={"gray"} />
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
            <Dialog.Title fontSize={18}>Müsaitlik Güncelle</Dialog.Title>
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
              <TextInput
                placeholder="Kapasite"
                containerStyle={{ marginBottom: 0 }}
                label="Kapasite"
                value={capacity}
                onChangeText={setCapacity}
              />
              {/* <TimeInput
                value={startTime}
                onValueChange={(e: any) => setStartTime(e)}
                label="Başlangıç Saati"
              /> */}
              <TimeInput
                value={endTime}
                onValueChange={(e: any) => setEndTime(e)}
                label="Bitiş Saati"
              />
              <ButtonWithoutFeedback onPress={handleSubmit} text="Güncelle" />
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
}
