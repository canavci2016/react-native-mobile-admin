import { ReactNode, useState } from "react";
import { RefreshControl, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "tamagui";

type ContainerProps = {
  children: ReactNode;
  isCentered?: boolean;
  enableRefreshing?: boolean;
  onRefresh?: () => Promise<boolean>;
};

export default function ScrollContainer({
  children,
  isCentered = false,
  enableRefreshing = false,
  onRefresh = async () => true,
}: ContainerProps) {
  const [refreshing, setRefreshing] = useState(false);

  const refreshHandler = async () => {
    setRefreshing(true);
    const result = await onRefresh();
    setRefreshing(false);
  };

  const props: Record<string, any> = {};
  if (enableRefreshing) {
    props["refreshControl"] = (
      <RefreshControl refreshing={refreshing} onRefresh={refreshHandler} />
    );
  }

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
        <ScrollView showsVerticalScrollIndicator={false} {...props}>
          {children}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
