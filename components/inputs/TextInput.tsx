import { Colors } from "@/constants/Colors";
import {
  TextInput as ReactNativeTextInput,
  StyleSheet,
  Text,
  TextInputProps,
  useWindowDimensions,
  View,
} from "react-native";

interface Props extends TextInputProps {
  error?: string;
}

export default function TextInput({ error, ...props }: Props) {
  const { width } = useWindowDimensions();
  return (
    <View style={styles.container}>
      <ReactNativeTextInput
        {...props}
        autoCapitalize="none"
        placeholderTextColor={Colors.textInput.placeHolderColor}
        style={[
          styles.input,
          {
            width: width * 0.8,
            borderColor: error
              ? Colors.textInput.errorColor
              : Colors.textInput.borderColor,
          },
        ]}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  input: {
    padding: 12,
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: "solid",
    backgroundColor: Colors.textInput.backgroundColor,
    color: Colors.textInput.color,
  },
  error: {
    fontSize: 12,
    color: Colors.textInput.errorColor,
  },
});
