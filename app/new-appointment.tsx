import UserListSelect from "@/components/appointments/userList-select";
import EmployeeListSelect from "@/components/availability/employee-list-select";
import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import DateInput from "@/components/inputs/DateInput";
import DropdownInput from "@/components/inputs/DropDownInput";
import { useCompanyAppointmentAddMutation } from "@/hooks/company/useCompanyAppointmentAddMutation";
import { useEmployeeAppointmentAddMutation } from "@/hooks/employee/useEmployeeAppointmentAddMutation";
import { useEmployeeEmployeeListByEmployeeIdLazyQuery } from "@/hooks/employee/useEmployeeEmployeeListByEmployeeIdLazyQuery";
import useUserRole from "@/hooks/useUserRole";
import { useRouter } from "expo-router";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { View } from "tamagui";
import ToastManager, { Toast } from "toastify-react-native";

const NewAppointment = () => {
  const router = useRouter();
  const { isCompany, isLoading: isRoleLoading } = useUserRole();
  const [date, setDate] = useState(new Date());
  const [employee, setEmployee] = useState("");
  const [items, setItems] = useState([]);
  const [availability, setAvailability] = useState("");
  const [user, setUser] = useState("");

  const {
    getEmployeeListById,
    data: employeeAvailability,
    refetch: refetchEmployeeAvailability,
  } = useEmployeeEmployeeListByEmployeeIdLazyQuery();

  const { createEmployeeAppointment, loading: empAppointmentLoading } =
    useEmployeeAppointmentAddMutation();
  const { createCompanyAppointment, loading: compAppointmentLoading } =
    useCompanyAppointmentAddMutation();

  useEffect(() => {
    if (employee) {
      getEmployeeListById({
        variables: {
          employeeId: employee,
          startDate: moment(date, "YYYY-MM-DD").format("YYYY-MM-DD"),
          endDate: moment(date, "YYYY-MM-DD").format("YYYY-MM-DD"),
        },
      });
    }
  }, [employee, date]);

  const handleAppointmentCreate = () => {
    if (!date) {
      Toast.warn("Lütfen tarih seçiniz");
      return;
    }

    if (!employee) {
      Toast.warn("Lütfen çalışan seçiniz");
      return;
    }

    if (!availability) {
      Toast.warn("Lütfen rabdevu zamanı seçiniz");
      return;
    }

    if (!user) {
      Toast.warn("Lütfen kullanıcı seçiniz");
      return;
    }

    const requestData = {
      employeeAvailabilityId: availability,
      userId: user,
    };

    isCompany
      ? createCompanyAppointment({
          variables: { payload: requestData },
          onCompleted() {
            Toast.success("Randevu başarıyla oluşturuldu.");
            router.push("/tabs/reservation");
          },
          onError(error) {
            Toast.error(error.message);
          },
        })
      : createEmployeeAppointment({
          variables: { payload: requestData },
          onCompleted() {
            Toast.success("Randevu başarıyla oluşturuldu.");
            router.push("/tabs/reservation");
          },
          onError(error) {
            Toast.error(error.message);
          },
        });
  };

  const availabilities =
    employeeAvailability?.map((item: any) => ({
      ...item,
      labelName: `${item.startTime} - ${item.endTime} (${item.numberOfAppointments}/${item.capacity})`,
    })) || [];

  return (
    <Container>
      <ToastManager />
      {(isRoleLoading || empAppointmentLoading || compAppointmentLoading) && (
        <LoadingOverlay />
      )}
      <View style={{ width: "100%" }}>
        <DateInput onValueChange={setDate} value={date} label="Tarih" />
      </View>
      <View style={{ width: "100%" }}>
        <EmployeeListSelect
          setVal={setEmployee}
          val={employee}
          setItems={setItems}
        />
      </View>
      <View style={{ width: "100%" }}>
        <DropdownInput
          onFocus={() => {
            refetchEmployeeAvailability();
          }}
          data={availabilities.map((us) => ({
            label: us.labelName,
            value: us.id,
          }))}
          label="Müsaitlikler"
          val={availability}
          icon="calendar"
          setVal={setAvailability}
        />
      </View>

      <UserListSelect setUser={setUser} user={user} />
      <View style={{ width: "100%", marginBlockEnd: 20 }}>
        <ButtonWithoutFeedback
          onPress={handleAppointmentCreate}
          text="Randevu Oluştur"
        />
      </View>
    </Container>
  );
};

export default NewAppointment;
