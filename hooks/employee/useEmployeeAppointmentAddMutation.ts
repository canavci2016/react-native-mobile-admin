import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Employee_Appointment_add = gql`
  mutation AdminApp_Employee_Appointment_add($payload:CompanyBookAppointmentInput!) {
    AdminApp_Employee_Appointment_add(payload:$payload)
  }
`;

export const useEmployeeAppointmentAddMutation = () => {
  const [createEmployeeAppointment, { data, loading }] = useMutation<any>(
    AdminApp_Employee_Appointment_add
  );

  return {
    data: data?.AdminApp_Employee_Appointment_add,
    createEmployeeAppointment,
    loading,
  };
};
