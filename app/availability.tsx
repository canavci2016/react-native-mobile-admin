import EmployeeAvailabilityCalendar from "@/components/availability/employee-availibility-calendar";
import EmployeeListSelect from "@/components/availability/employee-list-select";
import Container from "@/components/containers/Container";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import React, { useEffect, useState } from "react";
import { View } from "tamagui";

const Availability = () => {
  const [val, setVal] = useState("");
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (items && items.length > 0) {
      setVal(items[0]?.id);
    }
  }, [items]);

  return (
    <Container>
      {isLoading && <LoadingOverlay />}
      <View flex={1} items={"flex-start"}>
        <EmployeeListSelect
          setVal={setVal}
          val={val}
          items={items}
          setItems={setItems}
          setIsEmployeeListLoading={setIsLoading}
        />
        <EmployeeAvailabilityCalendar
          employeeId={val}
          setIsEmployeeAvailabilityLoading={setIsLoading}
        />
      </View>
    </Container>
  );
};

export default Availability;
