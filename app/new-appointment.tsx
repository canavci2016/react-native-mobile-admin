import EmployeeListSelect from "@/components/availability/employee-list-select";
import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import DateInput from "@/components/inputs/DateInput";
import SelectInput from "@/components/inputs/SelectInput";
import { useCompanyAppointmentAddMutation } from "@/hooks/company/useCompanyAppointmentAddMutation";
import { useCompanyEmployeeListByEmployeeIdLazyQuery } from "@/hooks/company/useCompanyEmployeeListByEmployeeIdLazyQuery";
import { useCompanyUserListQuery } from "@/hooks/company/useCompanyUserListQuery";
import { useEmployeeAppointmentAddMutation } from "@/hooks/employee/useEmployeeAppointmentAddMutation";
import { useEmployeeEmployeeListByEmployeeIdLazyQuery } from "@/hooks/employee/useEmployeeEmployeeListByEmployeeIdLazyQuery";
import { useEmployeeUserListQuery } from "@/hooks/employee/useEmployeeUserListQuery";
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
  const [isLoading, setIsLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [availability, setAvailability] = useState("");
  const [data, setData] = useState([]);
  const [userList, setUserList] = useState([]);
  const [user, setUser] = useState("");

  const { getEmployeeListById, data: employeeAvailability } =
    useEmployeeEmployeeListByEmployeeIdLazyQuery();
  const { getCompanyEmployeeListById, data: companyAvailability } =
    useCompanyEmployeeListByEmployeeIdLazyQuery();

  const { getCompanyUserList, data: companyUserList } =
    useCompanyUserListQuery();
  const { getEmployeeUserList, data: employeeUserList } =
    useEmployeeUserListQuery();

  const { createEmployeeAppointment, loading: empAppointmentLoading } =
    useEmployeeAppointmentAddMutation();
  const { createCompanyAppointment, loading: compAppointmentLoading } =
    useCompanyAppointmentAddMutation();

  useEffect(() => {
    if (!isRoleLoading) {
      isCompany ? getCompanyUserList() : getEmployeeUserList();
    }
  });

  useEffect(() => {
    if (!isRoleLoading) {
      isCompany
        ? getCompanyEmployeeListById({
            variables: {
              employeeId: employee,
              startDate: moment(date, "YYYY-MM-DD").format("YYYY-MM-DD"),
              endDate: moment(date, "YYYY-MM-DD").format("YYYY-MM-DD"),
            },
          })
        : getEmployeeListById({
            variables: {
              startDate: moment(date, "YYYY-MM-DD").format("YYYY-MM-DD"),
              endDate: moment(date, "YYYY-MM-DD").format("YYYY-MM-DD"),
            },
          });
    }
  }, [employee, date]);

  useEffect(() => {
    if (employeeUserList) {
      setUserList(
        employeeUserList?.map((item: any) => ({
          ...item,
          fullName: `${item.name} ${item.lastName}`,
        }))
      );
    }

    if (companyUserList) {
      setUserList(
        companyUserList?.map((item: any) => ({
          ...item,
          fullName: `${item.name} ${item.lastName}`,
        }))
      );
    }
  }, [employeeUserList, companyUserList]);

  useEffect(() => {
    if (employeeAvailability) {
      setData(
        employeeAvailability?.map((item: any) => ({
          ...item,
          labelName: `${item.startTime} - ${item.endTime} (${item.numberOfAppointments}/${item.capacity})`,
        }))
      );
    }

    if (companyAvailability) {
      setData(
        companyAvailability?.map((item: any) => ({
          ...item,
          labelName: `${item.startTime} - ${item.endTime} (${item.numberOfAppointments}/${item.capacity})`,
        }))
      );
    }
  }, [employeeAvailability, companyAvailability]);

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
            router.push("/");
          },
          onError(error) {
            Toast.error(error.message);
          },
        })
      : createEmployeeAppointment({
          variables: { payload: requestData },
          onCompleted() {
            router.push("/");
          },
          onError(error) {
            Toast.error(error.message);
          },
        });
  };

  return (
    <Container>
      <ToastManager />
      {(isLoading ||
        isRoleLoading ||
        empAppointmentLoading ||
        compAppointmentLoading) && <LoadingOverlay />}
      <View style={{ width: "100%", marginBlockEnd: 20 }}>
        <DateInput onValueChange={setDate} value={date} label="Tarih" />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 20 }}>
        <EmployeeListSelect
          setVal={setEmployee}
          val={employee}
          items={items}
          setItems={setItems}
          setIsEmployeeListLoading={setIsLoading}
        />
      </View>
      <View style={{ width: "100%", marginBlockEnd: 20 }}>
        <SelectInput
          options={data}
          setVal={setAvailability}
          val={availability}
          valueKey="id"
          labelKey="labelName"
          label="Randevu Zamanı"
        />
      </View>

      <View style={{ width: "100%", marginBlockEnd: 20 }}>
        <SelectInput
          options={userList}
          setVal={setUser}
          val={user}
          valueKey="id"
          labelKey="fullName"
          label="Kullanıcı"
        />
      </View>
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
