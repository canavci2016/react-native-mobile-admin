import { GestureResponderEvent, Text } from "react-native";

type LinkButtonProps = {
  onPress: (e: GestureResponderEvent) => void;
  text: string;
};
export default function LinkButton({ text, onPress }: LinkButtonProps) {
  return <Text onPress={onPress}>{text}</Text>;
}
