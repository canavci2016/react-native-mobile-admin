import { useCompanyUserPackageUpdateForAUserQuery } from "@/hooks/company/useCompanyUserPackageUpdateForAUserQuery";
import { X } from "@tamagui/lucide-icons";
import React, { useState } from "react";
import { View } from "react-native";
import { Button, Dialog } from "tamagui";
import PrimaryButton from "../buttons/PrimaryButton";
import LoadingOverlay from "../feedbacks/LoadingOverlay";
import UserPackageForm from "./user-package-form";

const UpdateUserPackageModal = ({
  refetch,
  item,
}: {
  refetch: any;
  item: any;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const { updateCompanyUserPackageUpdateForAUser, loading } =
    useCompanyUserPackageUpdateForAUserQuery();

  return (
    <View>
      {loading && <LoadingOverlay />}
      <Dialog modal open={isOpen}>
        <Dialog.Trigger asChild onPress={() => setIsOpen(true)}>
          <PrimaryButton text="Güncelle" variant="outline" />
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
            <Dialog.Title fontSize={18}>Kullanıcı Paketi Güncelle</Dialog.Title>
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
              <UserPackageForm
                setIsOpen={setIsOpen}
                refetch={refetch}
                mutation={updateCompanyUserPackageUpdateForAUser}
                defaultValues={item}
              />
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
};

export default UpdateUserPackageModal;
