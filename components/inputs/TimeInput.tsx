import { Colors } from "@/constants/Colors";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Pressable } from "react-native";
import { Input, Text } from "tamagui";

export default function TimeInput({
  onValueChange,
  label,
  value,
}: {
  onValueChange: any;
  label?: string;
  value: Date;
}) {
  const [show, setShow] = useState(false);

  const formatTime = (date: Date) =>
    `${date.getHours().toString().padStart(2, "0")}:${date
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === "set" && selectedDate) {
      onValueChange(selectedDate);
    }
    setShow(false);
  };

  return (
    <>
      <Pressable onPress={() => setShow(true)}>
        {label && <Text marginBlockEnd={"$2"}>{label}</Text>}
        <Input
          value={formatTime(value)}
          editable={false}
          pointerEvents="none"
          style={{
            borderRadius: 4,
            borderWidth: 1,
            borderStyle: "solid",
            backgroundColor: Colors.textInput.backgroundColor,
            borderColor: Colors.textInput.color,
            color: Colors.textInput.color,
          }}
        />
      </Pressable>

      {show && (
        <DateTimePicker
          locale="tr"
          display="spinner"
          minuteInterval={15}
          value={value}
          mode="time"
          is24Hour={true}
          onChange={onChange}
        />
      )}
    </>
  );
}
