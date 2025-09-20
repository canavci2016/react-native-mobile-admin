import React, { ReactNode } from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ContainerProps = {
  children: ReactNode;
  isCentered?: boolean;
};

export default function Container({
  children,
  isCentered = false,
}: ContainerProps) {
  return (
    <React.Fragment>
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
        {children}
      </SafeAreaView>
    </React.Fragment>
  );
}
