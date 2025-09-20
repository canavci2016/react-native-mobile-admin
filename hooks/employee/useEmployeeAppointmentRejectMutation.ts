import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Employee_Appointment_reject = gql`
  mutation AdminApp_Employee_Appointment_reject(
    $comment: String
    $id: String!
  ) {
    AdminApp_Employee_Appointment_reject(comment: $comment, id: $id)
  }
`;

export const useEmployeeAppointmentRejectMutation = () => {
  const [rejectEmployeeAppointment, { data, loading }] = useMutation<any>(
    AdminApp_Employee_Appointment_reject
  );

  return {
    data: data?.AdminApp_Employee_Appointment_reject,
    rejectEmployeeAppointment,
    loading,
  };
};
