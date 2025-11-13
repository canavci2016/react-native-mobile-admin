import PrimaryButton from "@/components/buttons/PrimaryButton";
import AppointmentCardItem from "@/components/cards/AppointmentCardItem";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import { AdminApp_Appointment_list } from "@/hooks/admin/useAdminAppointmentListQuery";
import { useQuery } from "@apollo/client/react";
import { useRouter } from "expo-router";
import moment from "moment";
import { FlatList } from "react-native";
import { View } from "tamagui";

export default function HomeScreen() {
  const payload = {
    startDate: moment()
      .subtract(2, "years")
      .startOf("month")
      .format("YYYY-MM-DD"),
    endDate: moment().endOf("month").format("YYYY-MM-DD"),
    pagination: { number: 1, length: 40 },
  };
  const { data, loading, refetch } = useQuery(AdminApp_Appointment_list, {
    variables: payload,
  });
  const router = useRouter();

  async function onRefresh() {
    refetch();

    return true;
  }

  const items = data?.AdminApp_Appointment_list || [];

  return (
    <Container>
      {loading && <LoadingOverlay />}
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
          text="Yeni Randevu"
          onPress={() => router.push("/new-appointment")}
          style={{ flex: 1 }}
        />
        <PrimaryButton
          text="Müsaitlik"
          onPress={() => router.push("/availability")}
          style={{ flex: 1 }}
          variant="outline"
        />
      </View>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={items}
        renderItem={({ item }) => (
          <AppointmentCardItem item={item} refetch={refetch} />
        )}
        keyExtractor={(item) => item.id!}
        contentContainerStyle={{
          gap: 10,
        }}
      />
    </Container>
  );
}
