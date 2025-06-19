import { Check, ChevronDown, ChevronUp } from "@tamagui/lucide-icons";
import React from "react";
import { Adapt, Select, Sheet, useWindowDimensions, YStack } from "tamagui";

interface SelectInputProps {
  options: any[];
  label?: string;
  val: string;
  valueKey?: string;
  labelKey?: string;
  setVal: (value: string) => void;
}

export default function SelectInput({
  options,
  val,
  setVal,
  label = "--Seçiniz--",
  valueKey = "id",
  labelKey = "name",
}: SelectInputProps) {
  const { width } = useWindowDimensions();

  return (
    <Select defaultValue={val} value={val} onValueChange={setVal}>
      <Select.Trigger
        iconAfter={ChevronDown}
        style={{
          maxWidth: width - 20,
          margin: "auto",
        }}
      >
        <Select.Value placeholder={label} />
      </Select.Trigger>
      <Adapt when="maxMd" platform="touch">
        <Sheet modal dismissOnSnapToBottom animation="medium">
          <Sheet.Frame>
            <Adapt.Contents />
          </Sheet.Frame>
          <Sheet.Overlay
            animation="lazy"
            enterStyle={{ opacity: 0 }}
            exitStyle={{ opacity: 0 }}
          />
        </Sheet>
      </Adapt>

      <Select.Content>
        <Select.ScrollUpButton position="relative" width="100%" height="$3">
          <YStack>
            <ChevronUp size={20} />
          </YStack>
        </Select.ScrollUpButton>

        <Select.Viewport>
          <Select.Group>
            {React.useMemo(
              () =>
                options?.map((item, i) => {
                  return (
                    <Select.Item
                      index={i}
                      key={item[labelKey]}
                      value={item[valueKey]}
                    >
                      <Select.ItemText>{item[labelKey]}</Select.ItemText>
                      <Select.ItemIndicator marginLeft="auto">
                        <Check size={16} />
                      </Select.ItemIndicator>
                    </Select.Item>
                  );
                }),
              [options, valueKey, labelKey]
            )}
          </Select.Group>
        </Select.Viewport>
        <Select.ScrollDownButton />
      </Select.Content>
    </Select>
  );
}
