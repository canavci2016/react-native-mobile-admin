import { gql } from "@apollo/client";
import { useLazyQuery } from "@apollo/client/react";

export const AdminApp_Company_Employee_Availability_list = gql`
  query AdminApp_Company_Employee_Availability_list(
    $employeeId: String!
    $startDate: String
    $endDate: String
  ) {
    AdminApp_Company_Employee_Availability_list(
      employeeId: $employeeId
      startDate: $startDate
      endDate: $endDate
    ) {
      id
      acceptNewAppointments
      availableDate
      capacity
      numberOfAppointments
      startTime
      endTime
      appointments {
        id
        employeeAvailabilityId
        status
        user {
          name
          lastName
          email
        }
      }
    }
  }
`;

export const useCompanyEmployeeListByEmployeeIdLazyQuery = () => {
  const [getCompanyEmployeeListById, { data, loading, refetch }] =
    useLazyQuery<any>(AdminApp_Company_Employee_Availability_list);

  return {
    data: data?.AdminApp_Company_Employee_Availability_list,
    getCompanyEmployeeListById,
    loading,
    refetch,
  };
};
