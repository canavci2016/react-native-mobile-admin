import AntDesign from "@expo/vector-icons/AntDesign";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

const DropdownInput = ({
  data,
  val = null,
  label,
  setVal,
  icon = "user",
  onFocus,
}: {
  data: { label: string; value: string }[];
  label: string;
  val: string | null;
  setVal: (val: string) => void;
  icon: "user" | "calendar" | "downcircleo" | "upcircleo";
  onFocus?: () => void;
}) => {
  const [isFocus, setIsFocus] = useState(false);

  const renderLabel = () => {
    if (val || isFocus) {
      return (
        <Text style={[styles.label, isFocus && { color: "blue" }]}>
          {label}
        </Text>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {renderLabel()}
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? label : "..."}
        searchPlaceholder="Arama ..."
        value={val}
        onFocus={() => {
          setIsFocus(true);
          onFocus && onFocus();
        }}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          setVal(item.value);
          setIsFocus(false);
        }}
        renderLeftIcon={() => (
          <AntDesign
            style={styles.icon}
            color={isFocus ? "blue" : "black"}
            name={icon}
            size={20}
          />
        )}
      />
    </View>
  );
};

export default DropdownInput;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    width: "100%",
    paddingBottom: 16,
    paddingTop: 16,
  },
  dropdown: {
    height: 50,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});
