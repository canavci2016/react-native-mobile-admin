import Container from "@/components/containers/Container";
import { useCompanyAppointmentListQuery } from "@/hooks/company/useCompanyAppointmentListQuery";
import { useEmployeeAppointmentListQuery } from "@/hooks/employee/useEmployeeAppointmentListQuery";
import useUserRole from "@/hooks/useUserRole";
import { Appointment } from "@/interfaces/Appointment";
import { Text, View } from "@tamagui/core";
import { useEffect, useState } from "react";
import { FlatList, StatusBar, StyleSheet } from "react-native";

export default function HomeScreen() {
  const [appointmentList, setAppointmentList] = useState<Appointment[] | []>(
    []
  );
  const { isEmployee } = useUserRole();
  const { getEmployeeAppointmentList, data: employeeData } =
    useEmployeeAppointmentListQuery();

  const { getCompanyAppointmentList, data: companyData } =
    useCompanyAppointmentListQuery();

  useEffect(() => {
    isEmployee ? getEmployeeAppointmentList() : getCompanyAppointmentList();
  }, [isEmployee]);

  useEffect(() => {
    if (employeeData) {
      setAppointmentList(employeeData);
    }

    if (companyData) {
      setAppointmentList(companyData);
    }
  }, [employeeData, companyData]);

  type ItemProps = { title: string };

  const Item = ({ title }: ItemProps) => (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  return (
    <Container>
      <FlatList
        data={appointmentList}
        renderItem={({ item }) => <Item title={item.status} />}
        keyExtractor={(item) => item.id!}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: "#f9c2ff",
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,
  },
});
