import Container from "@/components/containers/Container";
import { useCompanyAppointmentListQuery } from "@/hooks/company/useCompanyAppointmentListQuery";
import { useEmployeeAppointmentListQuery } from "@/hooks/employee/useEmployeeAppointmentListQuery";
import useUserRole from "@/hooks/useUserRole";
import { Appointment } from "@/interfaces/Appointment";
import { Text, View } from "@tamagui/core";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet } from "react-native";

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

  type ItemProps = { item: Appointment };

  const Item = ({ item }: ItemProps) => (
    <View style={styles.item}>
      <View style={styles.itemRow}>
        <Text style={styles.itemRowLeft}>Çalışan : </Text>
        <View style={styles.itemRowRight}>
          <Text style={styles.title}>{item.employee.name}</Text>
          <Text style={styles.title}>{item.employee.lastName}</Text>
        </View>
      </View>

      <View style={styles.itemRow}>
        <Text style={styles.itemRowLeft}>Kullanıcı : </Text>
        <View style={styles.itemRowRight}>
          <Text style={styles.title}>{item.user.name}</Text>
          <Text style={styles.title}>{item.user.lastName}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <Container>
      <FlatList
        data={appointmentList}
        renderItem={({ item }) => <Item item={item} />}
        keyExtractor={(item) => item.id!}
      />
    </Container>
  );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    flexDirection: "column",
    gap: 10,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    padding: 12,
    borderRadius: 12,
  },
  itemRow: {
    flex: 5,
    flexDirection: "row",
    gap: 10,
  },
  itemRowLeft: {
    flex: 7,
    fontWeight: "bold",
    fontSize: 16,
  },
  itemRowRight: {
    flexDirection: "row",
    gap: 10,
  },
  title: {
    fontSize: 16,
  },
});
