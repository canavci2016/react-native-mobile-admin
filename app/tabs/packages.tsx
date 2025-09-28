import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import AddPackageModal from "@/components/packages/add-package-modal";
import { useCompanyUserPackageListQuery } from "@/hooks/company/useCompanyUserPackageListQuery";
import { PenSquare, Trash } from "@tamagui/lucide-icons";
import React, { useState } from "react";
import { FlatList } from "react-native";
import { Button, Text, View } from "tamagui";
import ToastManager from "toastify-react-native";

const Packages = () => {
  const [selectedItem, setSelectedItem] = useState({} as any);

  const { data, loading, refetch } = useCompanyUserPackageListQuery();

  const renderItem = ({ item }: { item: any }) => {
    return (
      <View
        onPress={() => setSelectedItem(item)}
        style={{
          width: "100%",
          backgroundColor: "#f8f8f8",
          borderWidth: 1,
          borderColor: "#DDDDDD",
          marginBlockEnd: 10,
          borderRadius: 10,
          padding: 20,
          gap: 10,
        }}
      >
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Paket Adı </Text>
          <Text>{item.name}</Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Period </Text>
          <Text>{item.expiresInNumber}</Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Period Tipi</Text>
          {item.expiresInType === "DAY" && <Text>Günlük</Text>}
          {item.expiresInType === "MONTH" && <Text>Aylık</Text>}
          {item.expiresInType === "YEAR" && <Text>Yıllık</Text>}
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Kota </Text>
          <Text>{item.quota}</Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Aktif/Pasif</Text>
          {item.isActive && (
            <Text
              style={{
                backgroundColor: "green",
                color: "white",
                paddingVertical: 4,
                paddingHorizontal: 8,
                borderRadius: 4,
              }}
            >
              Aktif
            </Text>
          )}
          {!item.isActive && (
            <Text
              style={{
                backgroundColor: "red",
                color: "white",
                paddingVertical: 4,
                paddingHorizontal: 8,
                borderRadius: 4,
              }}
            >
              Pasif
            </Text>
          )}
        </View>
        {selectedItem?.id === item?.id && (
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBlockStart: 10,
            }}
          >
            <Button
              variant="outlined"
              size={34}
              icon={<Trash size={20} color={"red"} />}
            ></Button>
            <Button
              variant="outlined"
              size={34}
              icon={<PenSquare size={20} color={"blue"} />}
            ></Button>
          </View>
        )}
      </View>
    );
  };

  return (
    <Container>
      <ToastManager />
      {loading && <LoadingOverlay />}
      <AddPackageModal refetch={refetch} />
      <FlatList
        horizontal={false}
        data={data}
        keyExtractor={(item) => item?.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={{ width: "100%" }}
      />
    </Container>
  );
};

export default Packages;
