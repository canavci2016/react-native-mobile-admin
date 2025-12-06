import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import Container from "@/components/containers/Container";
import EmployeeDeleteModal from "@/components/employees/employee-delete-modal";
import UpdateEmployeeModal from "@/components/employees/update-employee-modal";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import Header from "@/components/shared/header";
import Pagination from "@/components/shared/pagination/pagination";
import { AdminApp_Employee_list } from "@/hooks/admin/useAdminEmployeeListQuery";
import { useQuery } from "@apollo/client/react";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import ToastManager from "toastify-react-native/components/ToastManager";

export default function Employees() {
  const pageLength = 10;
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const { loading, error, data, refetch } = useQuery(AdminApp_Employee_list, {
    variables: { pagination: { number: 1, length: pageLength } },
  });
  const { reload = null } = useLocalSearchParams();

  useEffect(() => {
    refetch({ pagination: { number: currentPage, length: pageLength } });
  }, [currentPage]);

  if (loading) return <LoadingOverlay />;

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
            marginBlockStart: 10,
          }}
        >
          <EmployeeDeleteModal selectedItem={item} refetch={refetch} />
          <UpdateEmployeeModal item={item} refetch={refetch} />
        </View>
      </Pressable>
    );
  };

  return (
    <Container>
      <Header />

      <ToastManager />
      {loading && <LoadingOverlay />}
      <ButtonWithoutFeedback
        style={{
          marginBlockEnd: 10,
        }}
        text="Yeni Çalışan Ekle"
        onPress={() => router.push("/employee/create")}
      />
      <FlatList
        refreshing={loading}
        onRefresh={() => refetch()}
        horizontal={false}
        data={data?.AdminApp_Employee_list || []}
        keyExtractor={(item) => item?.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={{ width: "100%" }}
        ListFooterComponent={
          <Pagination
            defaultItemCount={pageLength}
            itemCount={data?.AdminApp_Employee_list.length || 0}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        }
      />
    </Container>
  );
}
