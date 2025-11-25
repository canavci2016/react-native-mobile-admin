import Badge from "@/components/badge";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import AssignUserPackageModal from "@/components/user-package/assign-user-package-modal";
import UpdateUserPackageModal from "@/components/user-package/update-user-package-modal";
import UserPackageDeleteModal from "@/components/user-package/user-package-delete-modal";
import { useAdminUserPackageListForAUserQuery } from "@/hooks/admin/useAdminUserPackageListForAUserQuery";
import { useCompanyUserPackageAttachMutation } from "@/hooks/company/useCompanyUserPackageAttachMutation";
import { useCompanyUserPackageListQuery } from "@/hooks/company/useCompanyUserPackageListQuery";
import { convertPackageExpiresType } from "@/utils/convertPackageExpiresType";
import { BadgeCheck } from "@tamagui/lucide-icons";
import { useLocalSearchParams } from "expo-router";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable } from "react-native";
import { Text, View, XStack } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";

export default function UserDetail() {
  const params = useLocalSearchParams();
  const [selectedItem, setSelectedItem] = useState({} as any);
  const { getUserPackageListForAUser, data, loading, refetch, error } =
    useAdminUserPackageListForAUserQuery();
  const { attachPackage } = useCompanyUserPackageAttachMutation();

  useEffect(() => {
    if (params?.id) {
      getUserPackageListForAUser({
        variables: { userId: params.id as string },
      });
    }
  }, [params]);

  const {
    data: packages,
    refetch: packageRefetch,
    error: packageError,
  } = useCompanyUserPackageListQuery();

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
        <XStack justify={"space-between"}>
          {item.valid ? (
            <BadgeCheck color={"$green8"} />
          ) : (
            <BadgeCheck color={"gray"} />
          )}

          <Badge
            color="default"
            text={convertPackageExpiresType(
              item.companyUserPackage.expiresInType
            )}
          />
        </XStack>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Kullanım Hakkı</Text>
          <Text>
            {item.numberOfUsage} / {item.quota}
          </Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Başlangıç Tarihi</Text>
          <Text>{moment(item.startDate).format("DD.MM.YYYY")}</Text>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Bitiş Tarihi</Text>
          <Text>{moment(item.endDate).format("DD.MM.YYYY")}</Text>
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
            <UserPackageDeleteModal selectedItem={item} refetch={refetch} />
            <UpdateUserPackageModal item={item} refetch={refetch} />
          </View>
        )}
      </Pressable>
    );
  };

  const updatedPackages = [];
  if (Array.isArray(packages)) {
    updatedPackages.push(
      ...packages.map((pkg) => ({
        label: pkg.name,
        value: pkg.id,
      }))
    );
  }

  function onAssignPackage(val: string) {
    attachPackage({
      variables: {
        payload: { id: val, userId: params.id as string },
      },
      onCompleted() {
        Toast.success("Paket başarıyla güncellendi.");
        refetch();
      },
      onError(error: any) {
        Toast.error(error.message);
      },
    });
  }


  return (
    <Container>
      <ToastManager />
      <ToastManager />

      {loading && <LoadingOverlay />}
      <AssignUserPackageModal
        data={updatedPackages}
        onSubmit={onAssignPackage}
      />

      <FlatList
        horizontal={false}
        refreshing={loading}
        onRefresh={() => refetch()}
        data={data}
        keyExtractor={(item) => item?.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={{ textAlign: "center" }}>Paket bulunamadı</Text>
        }
        style={{ width: "100%" }}
      />
    </Container>
  );
}
