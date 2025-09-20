import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

export const AdminApp_Employee_Appointment_accept = gql`
  mutation AdminApp_Employee_Appointment_accept(
    $comment: String
    $id: String!
  ) {
    AdminApp_Employee_Appointment_accept(comment: $comment, id: $id)
  }
`;

export const useEmployeeAppointmentAcceptMutation = () => {
  const [acceptEmployeeAppointment, { data, loading }] = useMutation<any>(
    AdminApp_Employee_Appointment_accept
  );

  return {
    data: data?.AdminApp_Employee_Appointment_accept,
    acceptEmployeeAppointment,
    loading,
  };
};
