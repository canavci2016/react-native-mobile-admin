import Badge from "@/components/badge";
import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import Container from "@/components/containers/Container";
import Header from "@/components/shared/header";
import Pagination from "@/components/shared/pagination/pagination";
import UserDeleteModal from "@/components/users/user-delete-modal";
import { AdminApp_User_list } from "@/hooks/admin/useAdminUserListQuery";
import useUserRole from "@/hooks/useUserRole";
import { useQuery } from "@apollo/client/react";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import ToastManager from "toastify-react-native/components/ToastManager";

export default function Users() {
  const pageLength = 10;
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const { loading, error, data, refetch } = useQuery(AdminApp_User_list, {
    variables: { pagination: { number: 1, length: pageLength } },
  });
  const { isCompany, isLoading: isRoleLoading } = useUserRole();
  const [search, setSearch] = useState("");
  const { reload = null } = useLocalSearchParams();

  useEffect(() => {
    refetch({ pagination: { number: currentPage, length: pageLength } });
  }, [currentPage]);

  useEffect(() => {
    if (reload) {
      refetch({ pagination: { number: currentPage, length: pageLength } });
    }
  }, [reload]);

  useEffect(() => {
    refetch({
      pagination: { number: currentPage, length: pageLength },
      q: search,
    });
  }, [search]);

  const renderItem = ({ item }: { item: any }) => {
    return (
      <Pressable
        onPress={() => 1}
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
          <Text>Ad Soyad</Text>
          <Text>
            {item.name} {item.lastName}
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
          <Text>E-posta </Text>
          <Text>{item.email ?? "-"}</Text>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Telefon </Text>
          <Text>{item.phone ?? "-"}</Text>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Kullanıcı Adı </Text>
          <Text>{item.userName ?? "-"}</Text>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text>Aktif Paket </Text>
          <View>
            {item.activePackageId ? (
              <Badge color="success" text="Var" />
            ) : (
              <Badge color="danger" text="Yok" />
            )}
          </View>
        </View>

        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "center",
            marginBlockStart: 10,
            gap: 16,
          }}
        >
          <UserDeleteModal selectedItem={item} refetch={refetch} />
          <PrimaryButton
            text="Güncelle"
            variant="outline"
            onPress={() =>
              router.navigate({
                pathname: "/user/[id]",
                params: { id: item.id },
              })
            }
          />
          {isCompany && (
            <PrimaryButton
              text="Paketler"
              onPress={() =>
                router.navigate({
                  pathname: "/user-package/[id]",
                  params: { id: item.id },
                })
              }
            />
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <Container>
      <ToastManager />
      <Header />
      <ButtonWithoutFeedback
        style={{
          marginBlockEnd: 10,
        }}
        text="Yeni Müşteri Ekle"
        onPress={() => router.push("/user/create")}
      />
      {/* Search Box */}
      <TextInput
        style={styles.search}
        placeholder="Arama yap..."
        value={search}
        onChangeText={setSearch}
      />

      {/* List */}
      <FlatList
        refreshing={loading}
        onRefresh={refetch}
        horizontal={false}
        data={data?.AdminApp_User_list || []}
        keyExtractor={(item) => item?.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={{ width: "100%" }}
        ListFooterComponent={
          <Pagination
            defaultItemCount={pageLength}
            itemCount={data?.AdminApp_User_list.length || 0}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        }
      />
    </Container>
  );
}
const styles = StyleSheet.create({
  search: {
    width: "100%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 12,
  },
});
