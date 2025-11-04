import { AdminApp_Employee_list } from "@/hooks/admin/useAdminEmployeeListQuery";
import { useQuery } from "@apollo/client/react";
import React, { useEffect } from "react";
import SelectInput from "../inputs/SelectInput";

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


  const { loading, error, data ,refetch} = useQuery(AdminApp_Employee_list, {
      variables: { pagination: { number: 1, length: 10 } },
    });

  setIsEmployeeListLoading(loading);

  useEffect(() => {
    if (Array.isArray(data?.AdminApp_Employee_list)) {
      setItems(
        data.AdminApp_Employee_list.map((item: any) => ({
          ...item,
          fullName: `${item.name} ${item.lastName}`,
        }))
      );
    }
  }, [data]);

  return (
    <SelectInput
      options={items}
      setVal={setVal}
      val={val}
      valueKey="id"
      labelKey="fullName"
      label="Çalışan"
    />
  );
}
