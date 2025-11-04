import Badge from "@/components/badge";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import Pagination from "@/components/shared/pagination/pagination";
import AddUserModal from "@/components/users/add-user-modal";
import UpdateUserModal from "@/components/users/update-user-modal";
import UserDeleteModal from "@/components/users/user-delete-modal";
import { useCompanyUserListLazyQuery } from "@/hooks/company/useCompanyUserListLazyQuery";
import { useEmployeeUserListLazyQuery } from "@/hooks/employee/useEmployeeUserListLazyQuery";
import useUserRole from "@/hooks/useUserRole";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import ToastManager from "toastify-react-native/components/ToastManager";

export default function Users() {
  const pageLength=5;
  const router = useRouter();
  const { isCompany, isLoading } = useUserRole();
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: companyUserList,
    loading: companyLoading,
    refetch: companyRefetch,
    getCompanyUserList,
  } = useCompanyUserListLazyQuery();
  const {
    data: employeeUserList,
    loading: employeeLoading,
    refetch: employeeRefetch,
    getEmployeeUserList,
  } = useEmployeeUserListLazyQuery();

  const [data, setData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({} as any);

 const loadData = useCallback((pageNumber:number) => {
   if (!isLoading) {
    const variables={pagination:{number:pageNumber,length:pageLength}};
      isCompany ? getCompanyUserList({variables}) : getEmployeeUserList({variables});
    }
  }, [isCompany, isLoading]);

  
  useEffect(() => {
    loadData(currentPage);
  }, [isCompany, isLoading,currentPage]);

  useEffect(() => {
    if (companyUserList && companyUserList?.length > 0) {
      setData(companyUserList);
    }

    if (employeeUserList && employeeUserList?.length > 0) {
      setData(employeeUserList);
    }
  }, [companyUserList, employeeUserList]);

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

        {selectedItem?.id === item?.id && (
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
            <UserDeleteModal
              selectedItem={item}
              refetch={isCompany ? companyRefetch : employeeRefetch}
            />
            <UpdateUserModal
              item={item}
              refetch={isCompany ? companyRefetch : employeeRefetch}
            />
            <PrimaryButton
              text="Detay"
              onPress={() =>
                router.navigate({
                  pathname: "/user-package/[id]",
                  params: { id: item.id },
                })
              }
            />
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <Container>
      <ToastManager />
      {(isLoading || companyLoading || employeeLoading) && <LoadingOverlay />}
      <AddUserModal refetch={isCompany ? companyRefetch : employeeRefetch} />
      <FlatList
        horizontal={false}
        data={data}
        keyExtractor={(item) => item?.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={{ width: "100%" }}
      />
      <Pagination
        defaultItemCount={pageLength}
        itemCount={data.length}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </Container>
  );
}
