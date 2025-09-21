import { useCompanyEmployeeAvailabilityDeleteMutation } from "@/hooks/company/useCompanyEmployeeAvailabilityDeleteMutation";
import { useEmployeeAvailabilityDeleteMutation } from "@/hooks/employee/useEmployeeAvailabilityDeleteMutation";
import useUserRole from "@/hooks/useUserRole";
import { Trash, X } from "@tamagui/lucide-icons";
import moment from "moment";
import React, { useState } from "react";
import { Text, View } from "react-native";
import { Button, Dialog } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";

export default function AvailabilityDeleteModal({
  selectedItem,
  refetch,
}: {
  selectedItem: any;
  refetch: any;
}) {
  const { isCompany } = useUserRole();
  const [isOpen, setIsOpen] = useState(false);
  const { deleteEmployeeAvailability } =
    useEmployeeAvailabilityDeleteMutation();
  const { deleteCompanyEmployeeAvailability } =
    useCompanyEmployeeAvailabilityDeleteMutation();

  const handleSubmit = () => {
    isCompany
      ? deleteCompanyEmployeeAvailability({
          variables: { id: selectedItem.id },
          onCompleted() {
            Toast.success("Silme işlemi başarıyla gerçekleşti");
            refetch();
            setIsOpen(false);
          },
          onError() {
            Toast.error(
              "İşlem sırasında bir hata oluştu lütfen tekrar deneyin"
            );
          },
        })
      : deleteEmployeeAvailability({
          variables: { id: selectedItem.id },
          onCompleted() {
            Toast.success("Silme işlemi başarıyla gerçekleşti");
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
          <Trash size={20} color={"red"} />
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
            <Dialog.Title fontSize={18}>Müsaitlik Sil</Dialog.Title>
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
            <View style={{ display: "flex", gap: 10 }}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Tarih :</Text>
                <Text>
                  {moment(selectedItem.availableDate).format("DD.MM.YYYY")}
                </Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Başlangıç Saati :</Text>
                <Text>{selectedItem.startTime}</Text>
              </View>

              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Bitiş Saati</Text>
                <Text>{selectedItem.endTime}</Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Kapasite :</Text>
                <Text>
                  {selectedItem.numberOfAppointments} / {selectedItem.capacity}
                </Text>
              </View>
              <View>
                <Text
                  style={{ fontWeight: 700, lineHeight: 24, marginTop: 20 }}
                >
                  Yukarıdaki bilgilere ait müsaitlik durumunu silmek
                  istediğinize emin misiniz?
                </Text>
              </View>
              <Button
                onPress={handleSubmit}
                style={{
                  backgroundColor: "red",
                }}
              >
                Sil
              </Button>
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
}
