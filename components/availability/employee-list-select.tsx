import { AdminApp_Employee_list } from "@/hooks/admin/useAdminEmployeeListQuery";
import { useQuery } from "@apollo/client/react";
import React from "react";
import DropdownInput from "../inputs/DropDownInput";

type EmployeeListSelectProps = {
  items: any[];
  setItems: any;
  val: any;
  setVal: any;
  setIsEmployeeListLoading: any;
};

export default function EmployeeListSelect({
  items,
  setItems,
  val,
  setVal,
  setIsEmployeeListLoading,
}: EmployeeListSelectProps) {
  const { loading, error, data, refetch } = useQuery(AdminApp_Employee_list, {
    variables: { pagination: { number: 1, length: 100 } },
  });

  const employees =
    data?.AdminApp_Employee_list.map((item: any) => ({
      ...item,
      fullName: `${item.name} ${item.lastName}`,
    })) || [];

  return (
    <DropdownInput
      data={employees.map((us) => ({ label: us.fullName, value: us.id }))}
      label="Çalışanlar"
      val={val}
      setVal={setVal}
    />
  );
}
