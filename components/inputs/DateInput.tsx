import { Colors } from "@/constants/Colors";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import moment from "moment";
import { useState } from "react";
import { Pressable } from "react-native";
import { Input, Text } from "tamagui";

export default function DateInput({
  onValueChange,
  label,
  value,
}: {
  onValueChange: any;
  label?: string;
  value: Date;
}) {
  const [show, setShow] = useState(false);

  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === "set" && selectedDate) {
      onValueChange(selectedDate);
    }
    setShow(false); // her durumda kapat
  };

  return (
    <>
      <Pressable onPress={() => setShow(true)}>
        {label && <Text marginBlockEnd={"$2"}>{label}</Text>}
        <Input
          value={moment(value).format("DD.MM.YYYY")}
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
          display="default"
          value={value}
          mode="date"
          is24Hour={true}
          onChange={onChange}
        />
      )}
    </>
  );
}
