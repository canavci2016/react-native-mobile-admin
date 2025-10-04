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
import { Button, Text, XStack } from "tamagui";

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
      <XStack
        display="flex"
        justify={"space-between"}
        gap={"$2"}
        marginBlockStart={"$4"}
        marginBlockEnd={"$4"}
      >
        <Button
          flex={1}
          onPress={() => router.push("/new-appointment")}
          style={{ backgroundColor: "black" }}
        >
          <Text style={{ color: "white" }}>Yeni Randevu</Text>
        </Button>
        <Button
          variant="outlined"
          flex={1}
          onPress={() => router.push("/availability")}
        >
          <Text>Müsaitlik</Text>
        </Button>
      </XStack>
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
