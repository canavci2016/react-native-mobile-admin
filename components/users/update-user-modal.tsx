import { useAdminUserPackageListForAUserQuery } from "@/hooks/admin/useAdminUserPackageListForAUserQuery";
import { useCompanyUserPackageListQuery } from "@/hooks/company/useCompanyUserPackageListQuery";
import { useCompanyUserUpdateMutation } from "@/hooks/company/useCompanyUserUpdateMutation";
import { X } from "@tamagui/lucide-icons";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Button, Dialog } from "tamagui";
import { Toast } from "toastify-react-native";
import PrimaryButton from "../buttons/PrimaryButton";
import LoadingOverlay from "../feedbacks/LoadingOverlay";
import UserForm from "./user-form";

const UpdateUserModal = ({ refetch, item }: { refetch: any; item: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  const { updateCompanyUser, loading } = useCompanyUserUpdateMutation();
  const {
    data: packages,
    refetch: packageRefetch,
    error: packageError,
  } = useCompanyUserPackageListQuery();

  const {
    getUserPackageListForAUser,
    data: selectedPackages,
    error,
  } = useAdminUserPackageListForAUserQuery();

  useEffect(() => {
    if (item?.id) {
      getUserPackageListForAUser({
        variables: { userId: item.id as string },
      });
    }
  }, [item]);

  const validPackages = selectedPackages?.filter((pkg: any) => pkg.valid);

  function onSubmit(payload: any) {
    updateCompanyUser({
      variables: {
        userId: item?.id,
        payload: payload,
      },
      onCompleted() {
        refetch();
        Toast.success("Kullanıcı başarıyla güncellendi.");
        setIsOpen(false);
      },
      onError(error: any) {
        Toast.error(error.message);
      },
    });
  }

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
            <Dialog.Title fontSize={18}>Kullanıcı Güncelle</Dialog.Title>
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
              <UserForm
                onSubmit={onSubmit}
                defaultValues={{
                  ...item,
                  selectedPackages: validPackages || [],
                }}
                packages={packages}
              />
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
};

export default UpdateUserModal;
