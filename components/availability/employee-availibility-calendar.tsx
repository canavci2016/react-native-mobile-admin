import { useCompanyEmployeeListByEmployeeIdLazyQuery } from "@/hooks/company/useCompanyEmployeeListByEmployeeIdLazyQuery";
import { useEmployeeEmployeeListByEmployeeIdLazyQuery } from "@/hooks/employee/useEmployeeEmployeeListByEmployeeIdLazyQuery";
import useUserRole from "@/hooks/useUserRole";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { FlatList, TouchableOpacity } from "react-native";
import { Text, View } from "tamagui";
import AvailabilityAddModal from "./availability-add-modal";
import AvailabilityDeleteModal from "./availability-delete-modal";
import AvailabilityEditModal from "./availability-edit-modal";
import EmployeeListSelect from "./employee-list-select";

moment.locale("tr");

type EmployeeAvailabilityCalendarProps = {
  employeeId: string;
  items: any;
  setSelectedDate: any;
  selectedDate: any;
  setVal: any;
  val: any;
  setItems: any;
  setIsLoading: any;
  setIsEmployeeAvailabilityLoading: any;
};

export default function EmployeeAvailabilityCalendar({
  employeeId,
  setSelectedDate,
  items,
  selectedDate,
  setVal,
  val,
  setIsLoading,
  setItems,
  setIsEmployeeAvailabilityLoading,
}: EmployeeAvailabilityCalendarProps) {
  const { isCompany, isLoading } = useUserRole();
  const [data, setData] = useState([]);
  const [startDate, setStartDate] = useState<string | null>(
    moment().format("YYYY-MM-DD")
  );
  const [selectedTime, setSelectedTime] = useState<string | null>();

  const {
    getEmployeeListById,
    data: employeeAvailability,
    refetch: refetchEmployee,
  } = useEmployeeEmployeeListByEmployeeIdLazyQuery();
  const {
    getCompanyEmployeeListById,
    data: companyAvailability,
    refetch: refetchCompany,
  } = useCompanyEmployeeListByEmployeeIdLazyQuery();

  useEffect(() => {
    if (!isLoading) {
      setIsEmployeeAvailabilityLoading(true);

      if (isCompany) {
        getCompanyEmployeeListById({
          variables: {
            employeeId,
            startDate: moment(startDate, "YYYY-MM-DD").format("YYYY-MM-DD"),
            endDate: moment(startDate, "YYYY-MM-DD").format("YYYY-MM-DD"),
          },
        }).finally(() => setIsEmployeeAvailabilityLoading(false));
      } else {
        getEmployeeListById({
          variables: {
            startDate: moment(startDate, "YYYY-MM-DD").format("YYYY-MM-DD"),
            endDate: moment(startDate, "YYYY-MM-DD").format("YYYY-MM-DD"),
          },
        }).finally(() => setIsEmployeeAvailabilityLoading(false));
      }
    }
  }, [isLoading, employeeId, startDate]);

  useEffect(() => {
    if (employeeAvailability) {
      setData(employeeAvailability);
    }

    if (companyAvailability) {
      setData(companyAvailability);
    }
  }, [employeeAvailability, companyAvailability]);

  const days = [];

  for (let day = 0; day < 15; day++) {
    days.push(moment().add(day, "days").format("YYYY-MM-DD"));
  }

  const renderItem = ({ item }: { item: string }) => {
    const isSelected = startDate === item;
    const date = moment(item);

    return (
      <TouchableOpacity
        onPress={() => {
          setStartDate(item);
          setSelectedDate(item);
          setSelectedTime(null);
        }}
        style={{
          width: 50,
          height: 70,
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

  const renderTimeItem = ({ item }: { item: any }) => {
    const isSelected = selectedTime === item?.id;

    let backgroundColor = "#FFF";

    if (item?.appointments?.length > 0) {
      if (item?.appointments[0]?.status == "ACCEPTED") {
        backgroundColor = "#97dfa8ff";
      } else if (item?.appointments[0]?.status == "REJECTED") {
        backgroundColor = "#ebb6baff";
      } else if (item?.appointments[0]?.status == "PENDING") {
        backgroundColor = "#e4caacff";
      }
    } else {
      if (!item?.acceptNewAppointments) {
        backgroundColor = "#DDD";
      }
    }

    return (
      <TouchableOpacity
        key={item?.id}
        onPress={() => setSelectedTime(item?.id)}
        style={{
          alignItems: "center",
          paddingVertical: 12,
          paddingHorizontal: 8,
          borderRadius: 12,
          backgroundColor: backgroundColor,
          borderWidth: isSelected ? 2 : 1,
          borderColor: isSelected ? "#90cbecff" : "#e0e0e0",
          marginBlockEnd: 10,
        }}
      >
        <View style={{ display: "flex", flexDirection: "row" }}>
          <View
            style={{
              display: "flex",
              flex: 1,
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text>Başlangıç Saati :</Text>
              <Text>{moment(item?.startTime, "HH:mm:ss").format("HH:mm")}</Text>
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text>Bitiş Saati :</Text>
              <Text>{moment(item?.endTime, "HH:mm:ss").format("HH:mm")}</Text>
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text>Kapasite :</Text>
              <Text>
                {item.numberOfAppointments} / {item.capacity}
              </Text>
            </View>
          </View>

          {isSelected && item.acceptNewAppointments && (
            <View
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "row",
                gap: 20,
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <AvailabilityEditModal
                selecteItem={item}
                refetch={isCompany ? refetchCompany : refetchEmployee}
              />
              <AvailabilityDeleteModal
                selectedItem={item}
                refetch={isCompany ? refetchCompany : refetchEmployee}
              />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={{
        width: "100%",
      }}
    >
      <AvailabilityAddModal
        employees={items}
        selectedDate={selectedDate}
        refetch={isCompany ? refetchCompany : refetchEmployee}
      />
      <EmployeeListSelect
        setVal={setVal}
        val={val}
        items={items}
        setItems={setItems}
        setIsEmployeeListLoading={setIsLoading}
      />
      <FlatList
        horizontal
        data={days}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingVertical: 10,
          marginBlockEnd: 20,
        }}
      />
      <FlatList
        data={data}
        ListEmptyComponent={
          <Text style={{ textAlign: "center" }}>İçerik bulunamadı</Text>
        }
        keyExtractor={(item) => item?.id}
        showsHorizontalScrollIndicator={false}
        renderItem={renderTimeItem}
      />
    </View>
  );
}
