import { Colors } from "@/constants/Colors";
import { StyleSheet } from "react-native";
import PhoneInput, { PhoneInputProps } from "react-native-phone-number-input";

interface PhoneNumberInputProps extends PhoneInputProps {}

const PhoneInputComponent = PhoneInput as any;

export default function PhoneNumberInput({ ...props }: PhoneNumberInputProps) {
  return (
    <PhoneInputComponent
      {...props}
      defaultCode="TR"
      layout="second"
      textInputProps={{
        placeholder: "Phone Number",
      }}
      containerStyle={styles.container}
      textContainerStyle={styles.textContainer}
      textInputStyle={styles.textInput}
      countryPickerProps={{
        countryCodes: ["TR"],
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: "solid",
    overflow: "hidden",
    marginBottom: 20,
  },
  textContainer: {
    backgroundColor: "white",
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  textInput: {
    backgroundColor: Colors.textInput.backgroundColor,
    color: Colors.textInput.color,
  },
});
