import { useCompanyUserPackageAddMutation } from "@/hooks/company/useCompanyUserPackageAddMutation";
import { X } from "@tamagui/lucide-icons";
import React, { useState } from "react";
import { View } from "react-native";
import { Button, Dialog } from "tamagui";
import LoadingOverlay from "../feedbacks/LoadingOverlay";
import AddNewPackageForm from "./add-new-package-form";

const AddPackageModal = ({ refetch }: { refetch: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  const { addCompanyUserPackage, loading } = useCompanyUserPackageAddMutation();

  return (
    <View style={{ width: "100%" }}>
      {loading && <LoadingOverlay />}
      <Dialog modal open={isOpen}>
        <Dialog.Trigger asChild onPress={() => setIsOpen(true)}>
          <Button
            style={{
              marginBlockEnd: 10,
            }}
          >
            Yeni Ekle
          </Button>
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
            <Dialog.Title fontSize={18}>Paket Ekle</Dialog.Title>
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
              <AddNewPackageForm
                setIsOpen={setIsOpen}
                refetch={refetch}
                addCompanyUserPackage={addCompanyUserPackage}
              />
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
};

export default AddPackageModal;
