import { ReactNode } from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "tamagui";

type ContainerProps = {
  children: ReactNode;
  isCentered?: boolean;
};

export default function ScrollContainer({
  children,
  isCentered = false,
}: ContainerProps) {
  return (
    <>
      <StatusBar barStyle="default" />
      <SafeAreaView
        style={{
          display: "flex",
          flex: 1,
          justifyContent: isCentered ? "center" : undefined,
          alignItems: isCentered ? "center" : undefined,
          backgroundColor: "#FFFFFF",
          padding: 12,
        }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>{children}</ScrollView>
      </SafeAreaView>
    </>
  );
}
