import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import AddPackageModal from "@/components/packages/add-package-modal";
import PackageDeleteModal from "@/components/packages/package-delete-modal";
import UpdatePackageModal from "@/components/packages/update-package-modal";
import { useCompanyUserPackageListQuery } from "@/hooks/company/useCompanyUserPackageListQuery";
import useUserRole from "@/hooks/useUserRole";
import React, { useState } from "react";
import { FlatList, Pressable } from "react-native";
import { Text, View } from "tamagui";
import ToastManager from "toastify-react-native";

const Packages = () => {
  const { isCompany, isLoading } = useUserRole();
  const [selectedItem, setSelectedItem] = useState({} as any);

  const { data, loading, refetch } = useCompanyUserPackageListQuery();

  const renderItem = ({ item }: { item: any }) => {
    return (
      <Pressable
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
                backgroundColor: "#E8FFD7",
                color: "#004030",
                fontSize: 12,
                padding: 4,
                borderRadius: 8,
              }}
            >
              Aktif
            </Text>
          )}
          {!item.isActive && (
            <Text
              style={{
                backgroundColor: "#FFD8D8",
                color: "#ED3500",
                fontSize: 12,
                padding: 4,
                borderRadius: 8,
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
            <PackageDeleteModal selectedItem={item} refetch={refetch} />
            <UpdatePackageModal item={item} refetch={refetch} />
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <Container>
      <ToastManager />
      {loading && <LoadingOverlay />}
      {isCompany && !isLoading && <AddPackageModal refetch={refetch} />}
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
