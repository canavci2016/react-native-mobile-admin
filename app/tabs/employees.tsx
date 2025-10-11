import Container from "@/components/containers/Container";
import AddEmployeeModal from "@/components/employees/add-employee-modal";
import EmployeeDeleteModal from "@/components/employees/employee-delete-modal";
import UpdateEmployeeModal from "@/components/employees/update-employee-modal";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import { useCompanyEmployeeListLazyQuery } from "@/hooks/company/useCompanyEmployeeListLazyQuery";
import { useEmployeeEmployeeListLazyQuery } from "@/hooks/employee/useEmployeeEmployeeListLazyQuery";
import useUserRole from "@/hooks/useUserRole";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import ToastManager from "toastify-react-native/components/ToastManager";

export default function Employees() {
  const { isCompany, isLoading } = useUserRole();
  const {
    data: companyEmployeeList,
    loading: companyLoading,
    refetch: companyRefetch,
    getCompanyEmployeeList,
  } = useCompanyEmployeeListLazyQuery();
  const {
    data: employeeEmployeeList,
    loading: employeeLoading,
    refetch: employeeRefetch,
    getEmployeeList,
  } = useEmployeeEmployeeListLazyQuery();

  const [data, setData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({} as any);

  useEffect(() => {
    if (!isLoading) {
      isCompany ? getCompanyEmployeeList() : getEmployeeList();
    }
  }, [isCompany, isLoading]);

  useEffect(() => {
    if (companyEmployeeList && companyEmployeeList?.length > 0) {
      setData(companyEmployeeList);
    }

    if (employeeEmployeeList && employeeEmployeeList?.length > 0) {
      setData(employeeEmployeeList);
    }
  }, [companyEmployeeList, employeeEmployeeList]);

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
            <EmployeeDeleteModal
              selectedItem={item}
              refetch={isCompany ? companyRefetch : employeeRefetch}
            />
            <UpdateEmployeeModal
              item={item}
              refetch={isCompany ? companyRefetch : employeeRefetch}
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
      <AddEmployeeModal
        refetch={isCompany ? companyRefetch : employeeRefetch}
      />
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
}
