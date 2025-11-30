import { gql, TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

type GetAdminAppointmentCountQuery = {
  AdminApp_Appointment_count: number;
};

export const AdminApp_Appointment_count: TypedDocumentNode<GetAdminAppointmentCountQuery> = gql`
  query AdminApp_Appointment_count(
    $employeeId: String
    $endDate: String
    $startDate: String
    $status: UserEmployeeAppointmentStatus
    $userId: String,
  ) {
    AdminApp_Appointment_count(
      employeeId: $employeeId
      endDate: $endDate
      startDate: $startDate
      status: $status
      userId: $userId,
    )
  }
`;


export const useAdminAppointmentCountQuery = (
  vars: {
    employeeId?: string,
    startDate?: string,
    endDate?: string,
    status?: string,
    userId?: string
  }

) => {
  const {
    loading,
    error,
    data,
    refetch,
  } = useQuery(AdminApp_Appointment_count, {
    variables: vars
  });

  return [data?.AdminApp_Appointment_count || 0, refetch, loading, error]
};