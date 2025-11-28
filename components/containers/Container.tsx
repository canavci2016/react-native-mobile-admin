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
          justifyContent: isCentered ? "center" : "flex-start",
          alignItems: isCentered ? "center" : "flex-start",
          backgroundColor: "#FFFFFF",
          padding: 12,
          paddingBottom: 0,
          paddingTop: 0,
        }}
      >
        {children}
      </SafeAreaView>
    </React.Fragment>
  );
}
