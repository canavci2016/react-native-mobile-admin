import { useCompanyEmployeeListByEmployeeIdLazyQuery } from "@/hooks/company/useCompanyEmployeeListByEmployeeIdLazyQuery";
import { useEmployeeEmployeeListByEmployeeIdLazyQuery } from "@/hooks/employee/useEmployeeEmployeeListByEmployeeIdLazyQuery";
import useUserRole from "@/hooks/useUserRole";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { FlatList, TouchableOpacity } from "react-native";
import { Text, View } from "tamagui";

type EmployeeAvailabilityCalendarProps = {
  employeeId: string;
  setIsEmployeeAvailabilityLoading: any;
};

export default function EmployeeAvailabilityCalendar({
  employeeId,
  setIsEmployeeAvailabilityLoading,
}: EmployeeAvailabilityCalendarProps) {
  const [data, setData] = useState([]);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(
    moment().format("YYYY-MM-DD")
  );
  const [selectedTime, setSelectedTime] = useState<string | null>();
  const { isCompany, isLoading } = useUserRole();
  const { getEmployeeListById, data: employeeAvailability } =
    useEmployeeEmployeeListByEmployeeIdLazyQuery();
  const { getCompanyEmployeeListById, data: companyAvailability } =
    useCompanyEmployeeListByEmployeeIdLazyQuery();

  useEffect(() => {
    if (!isLoading) {
      setIsEmployeeAvailabilityLoading(true);
      isCompany
        ? getCompanyEmployeeListById({
            variables: {
              employeeId,
              startDate,
              endDate,
            },
          })
            .then((data) => console.log(data))
            .finally(() => setIsEmployeeAvailabilityLoading(false))
        : getEmployeeListById({
            variables: {
              startDate,
              endDate,
            },
          })
            .then((data) => console.log(data))
            .finally(() => setIsEmployeeAvailabilityLoading(false));
    }
  }, [isLoading, employeeId, startDate, endDate]);

  const days = [];

  for (let day = 0; day < 15; day++) {
    days.push(moment().add(day, "days").format("YYYY-MM-DD"));
  }

  const renderItem = ({ item }: { item: string }) => {
    const isSelected = selectedDate === item;
    const date = moment(item);

    return (
      <TouchableOpacity
        onPress={() => {
          setSelectedDate(item);
          setSelectedTime(null);
        }}
        style={{
          width: 50,
          marginHorizontal: 2,
          alignItems: "center",
          paddingVertical: 12,
          borderRadius: 12,
          backgroundColor: "#fff",
          borderWidth: isSelected ? 2 : 1,
          borderColor: isSelected ? "#69d181" : "#FFFFFF",
        }}
      >
        <Text style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>
          {date.format("ddd")}
        </Text>
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#333" }}>
          {date.format("D")}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <FlatList
        horizontal
        data={days}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 10 }}
      />
      <FlatList
        data={data}
        renderItem={({ item }: { item: any }) => (
          <Text key={item.id}>{item?.startTime}</Text>
        )}
      />
    </View>
  );
}
