import { X } from "@tamagui/lucide-icons";
import React, { useState } from "react";
import { View } from "react-native";
import { Button, Dialog, Label } from "tamagui";
import ButtonWithoutFeedback from "../buttons/ButtonWithoutFeedback";
import DropdownInput from "../inputs/DropDownInput";

const AssignUserPackageModal = ({
  data,
  onSubmit,
}: {
  data: { label: string; value: string }[];
  onSubmit: (val: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [val, setVal] = useState("");

  function onPressSubmit() {
    onSubmit(val);
    setIsOpen(false);
  }

  return (
    <View style={{ width: "100%" }}>
      <Dialog modal open={isOpen}>
        <Dialog.Trigger asChild onPress={() => setIsOpen(true)}>
          <ButtonWithoutFeedback
            style={{
              marginBlockEnd: 10,
            }}
            text="Yeni Paket Ekle"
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
              <View style={{ width: "100%", marginBlockEnd: 10 }}>
                <Label>Paketler</Label>
                <DropdownInput
                  data={data}
                  label={""}
                  val={val}
                  setVal={setVal}
                />
              </View>
              <View style={{ width: "100%" }}>
                <ButtonWithoutFeedback onPress={onPressSubmit} text="Kaydet" />
              </View>
            </View>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </View>
  );
};

export default AssignUserPackageModal;
