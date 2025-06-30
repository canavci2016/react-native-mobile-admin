import { ReactNode } from "react";
import { ScrollView, View } from "tamagui";

type ContainerProps = {
  children: ReactNode;
  isCentered?: boolean;
};

export default function Container({
  children,
  isCentered = false,
}: ContainerProps) {
  return (
    <View
      style={{
        display: "flex",
        flex: 1,
        justifyContent: isCentered ? "center" : "flex-start",
        alignItems: isCentered ? "center" : "flex-start",
        backgroundColor: "#FFFFFF",
      }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>{children}</ScrollView>
    </View>
  );
}
