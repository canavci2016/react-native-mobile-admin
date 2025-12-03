import { AdminApp_Employee_list } from "@/hooks/admin/useAdminEmployeeListQuery";
import { useQuery } from "@apollo/client/react";
import React, { useEffect } from "react";
import DropdownInput from "../inputs/DropDownInput";

type EmployeeListSelectProps = {
  setItems: any;
  val: any;
  setVal: any;
};

export default function EmployeeListSelect({
  setItems,
  val,
  setVal,
}: EmployeeListSelectProps) {
  const { loading, error, data, refetch } = useQuery(AdminApp_Employee_list, {
    variables: { pagination: { number: 1, length: 100 } },
  });

  useEffect(() => {
    const list = data?.AdminApp_Employee_list || [];
    if (list) {
      const formatted = list.map((item: any) => ({
        ...item,
        fullName: `${item.name} ${item.lastName}`,
      }));
      setItems(formatted);
    }
  }, [data, setItems]);

  const employees =
    data?.AdminApp_Employee_list.map((item: any) => ({
      ...item,
      fullName: `${item.name} ${item.lastName}`,
    })) || [];

  return (
    <DropdownInput
      onFocus={() => {
        refetch();
      }}
      data={employees.map((us) => ({ label: us.fullName, value: us.id }))}
      label="Çalışanlar"
      val={val}
      setVal={setVal}
      icon={"user"}
    />
  );
}
