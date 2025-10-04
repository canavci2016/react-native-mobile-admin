import { useCompanyUserPackageDeleteMutation } from "@/hooks/company/useCompanyUserPackageDeleteMutation";
import { Trash, X } from "@tamagui/lucide-icons";
import React, { useState } from "react";
import { Text, View } from "react-native";
import { Button, Dialog } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";

export default function PackageDeleteModal({
  selectedItem,
  refetch,
}: {
  selectedItem: any;
  refetch: any;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const { deleteUserPackage } = useCompanyUserPackageDeleteMutation();

  const handleSubmit = () => {
    deleteUserPackage({
      variables: { id: selectedItem.id },
      onCompleted() {
        Toast.success("Silme işlemi başarıyla gerçekleşti");
        refetch();
        setIsOpen(false);
      },
      onError(err) {
        Toast.error(err?.message ?? "İşlem sırasında bir hata oluştu");
      },
    });
  };

  return (
    <View>
      <ToastManager />

      <Dialog modal open={isOpen}>
        <Dialog.Trigger asChild onPress={() => setIsOpen(true)}>
          <Button
            variant="outlined"
            size={34}
            icon={<Trash size={20} color={"red"} />}
          ></Button>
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
            <Dialog.Title fontSize={18}>Paket Sil</Dialog.Title>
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
                <Text>Adı :</Text>
                <Text>{selectedItem?.name}</Text>
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Period :</Text>
                <Text>{selectedItem.expiresInNumber}</Text>
              </View>

              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Period Tipi</Text>
                {selectedItem.expiresInType === "DAY" && <Text>Günlük</Text>}
                {selectedItem.expiresInType === "MONTH" && <Text>Aylık</Text>}
                {selectedItem.expiresInType === "YEAR" && <Text>Yıllık</Text>}
              </View>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Kota :</Text>
                <Text>{selectedItem.quota}</Text>
              </View>
              <View>
                <Text
                  style={{ fontWeight: 700, lineHeight: 24, marginTop: 20 }}
                >
                  Yukarıdaki bilgilere ait paketi silmek istediğinize emin
                  misiniz?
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
