import { Colors } from "@/constants/Colors";
import {
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  TouchableWithoutFeedbackProps,
} from "react-native";

interface ButtonWithoutFeedbackProps extends TouchableWithoutFeedbackProps {
  text: string;
}

export default function ButtonWithoutFeedback({
  text,
  ...props
}: ButtonWithoutFeedbackProps) {
  return (
    <TouchableWithoutFeedback {...props}>
      <Text style={[styles.button]}>{text}</Text>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: Colors.buttons.primary.borderColor,
    backgroundColor: Colors.buttons.primary.backgroundColor,
    color: Colors.buttons.primary.color,
    textAlign: "center",
    width: "100%",
  },
});
