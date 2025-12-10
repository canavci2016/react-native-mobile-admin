import PrimaryButton from "@/components/buttons/PrimaryButton";
import AppointmentCardItem from "@/components/cards/AppointmentCardItem";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import Header from "@/components/shared/header";
import Pagination from "@/components/shared/pagination/pagination";
import { AdminApp_Appointment_list } from "@/hooks/admin/useAdminAppointmentListQuery";
import { useQuery } from "@apollo/client/react";
import { useRouter } from "expo-router";
import moment from "moment";
import { useEffect, useState } from "react";
import { FlatList, Text } from "react-native";
import { View } from "tamagui";

export default function HomeScreen() {
  const pageLength = 10;
  const payload = {
    startDate: moment()
      .subtract(2, "years")
      .startOf("month")
      .format("YYYY-MM-DD"),
    endDate: moment().endOf("month").format("YYYY-MM-DD"),
    pagination: { number: 1, length: pageLength },
  };
  const { data, loading, refetch } = useQuery(AdminApp_Appointment_list, {
    variables: payload,
  });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    refetch({ pagination: { number: currentPage, length: pageLength } });
  }, [currentPage]);

  const router = useRouter();

  async function onRefresh() {
    refetch({ pagination: { number: currentPage, length: pageLength } });
  }

  const items = data?.AdminApp_Appointment_list || [];

  return (
    <Container>
      {loading && <LoadingOverlay />}
      <Header />
      <View
        style={{
          flexDirection: "row",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          marginBlockEnd: 16,
        }}
      >
        <PrimaryButton
          text="Randevu oluştur"
          onPress={() => router.push("/new-appointment")}
          style={{ flex: 1 }}
        />
        <PrimaryButton
          text="Müsaitlik oluştur"
          onPress={() => router.push("/availability")}
          style={{ flex: 1 }}
          variant="outline"
        />
      </View>
      <FlatList
        refreshing={loading}
        onRefresh={onRefresh}
        showsVerticalScrollIndicator={false}
        data={items}
        renderItem={({ item }) => (
          <AppointmentCardItem item={item} refetch={refetch} />
        )}
        keyExtractor={(item) => item.id!}
        contentContainerStyle={{
          gap: 10,
        }}
        ListFooterComponent={
          <Pagination
            defaultItemCount={pageLength}
            itemCount={items.length}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        }
        ListEmptyComponent={
          <View>
            <Text>Randevu bulunamadı.</Text>
          </View>
        }
      />
    </Container>
  );
}
