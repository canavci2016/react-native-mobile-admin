import PrimaryButton from "@/components/buttons/PrimaryButton";
import AppointmentCardItem from "@/components/cards/AppointmentCardItem";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import { useCompanyAppointmentListQuery } from "@/hooks/company/useCompanyAppointmentListQuery";
import { useEmployeeAppointmentListQuery } from "@/hooks/employee/useEmployeeAppointmentListQuery";
import useUserRole from "@/hooks/useUserRole";
import { Appointment } from "@/interfaces/Appointment";
import { useRouter } from "expo-router";
import moment from "moment";
import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { View } from "tamagui";

export default function HomeScreen() {
  const router = useRouter();
  const [appointmentList, setAppointmentList] = useState<Appointment[] | []>(
    []
  );
  const { isEmployee, isLoading } = useUserRole();
  const {
    getEmployeeAppointmentList,
    data: employeeData,
    refetch: employeeRefetch,
    loading: employeeLoading,
  } = useEmployeeAppointmentListQuery();

  const {
    getCompanyAppointmentList,
    data: companyData,
    refetch: companyRefetch,
    loading: companyLoading,
  } = useCompanyAppointmentListQuery();

  useEffect(() => {
    if (!isLoading) {
      const payload = {
        startDate: moment().startOf("month").format("YYYY-MM-DD"),
        endDate: moment().endOf("month").format("YYYY-MM-DD"),
      };

      isEmployee
        ? getEmployeeAppointmentList({
            variables: payload,
          })
        : getCompanyAppointmentList({
            variables: payload,
          });
    }
  }, [isEmployee, isLoading]);

  useEffect(() => {
    if (employeeData) {
      setAppointmentList(employeeData);
    }

    if (companyData) {
      setAppointmentList(companyData);
    }
  }, [employeeData, companyData]);

  return (
    <Container>
      {(employeeLoading || companyLoading) && <LoadingOverlay />}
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
        data={appointmentList}
        renderItem={({ item }) => (
          <AppointmentCardItem
            item={item}
            refetch={
              !isLoading
                ? isEmployee
                  ? employeeRefetch
                  : companyRefetch
                : () => {}
            }
          />
        )}
        keyExtractor={(item) => item.id!}
        contentContainerStyle={{
          gap: 10,
        }}
      />
    </Container>
  );
}
