import { useCompanyEmployeeAddMutation } from "@/hooks/company/useCompanyEmployeeAddMutation";
import { X } from "@tamagui/lucide-icons";
import React, { useState } from "react";
import { View } from "react-native";
import { Button, Dialog } from "tamagui";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import LoadingOverlay from "../feedbacks/LoadingOverlay";
import { BasicErrorDisplay } from "../shared/basic-error";
import EmployeeForm from "./employee-form";

const AddEmployeeModal = ({ refetch }: { refetch: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  const { addCompanyEmployee, loading, error } =
    useCompanyEmployeeAddMutation();

  return (
    <View style={{ width: "100%" }}>
      {loading && <LoadingOverlay />}
      <Dialog modal open={isOpen}>
        <Dialog.Trigger asChild onPress={() => setIsOpen(true)}>
          <ButtonWithoutFeedback
            style={{
              marginBlockEnd: 10,
            }}
            text="Yeni Ekle"
          />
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
            <BasicErrorDisplay error={error} />
            <Dialog.Title fontSize={18}>Kullanıcı Ekle</Dialog.Title>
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
              <EmployeeForm
                setIsOpen={setIsOpen}
                refetch={refetch}
                mutation={addCompanyEmployee}
                defaultValues={{
                  name: "",
                  email: "",
                  lastName: "",
                  password: "",
                  phone: "",
                  userName: "",
                }}
              />
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
};

export default AddEmployeeModal;
