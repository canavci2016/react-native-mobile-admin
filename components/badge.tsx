import React from "react";
import { Text } from "tamagui";

type BadgeProps = {
  color: "danger" | "success" | "warning" | "default";
  text: string;
};

export default function Badge({ text, color = "default" }: BadgeProps) {
  const colorStyle = {
    backgroundColor: "#E0D9D9",
    color: "#333333",
  };

  if (color === "danger") {
    colorStyle.backgroundColor = "#E14C38";
    colorStyle.color = "#FFFFFF";
  } else if (color === "warning") {
    colorStyle.backgroundColor = "#FF9D00";
    colorStyle.color = "#FFFFFF";
  } else if (color === "success") {
    colorStyle.backgroundColor = "#4C763B";
    colorStyle.color = "#FFFFFF";
  } else if (color === "default") {
    colorStyle.backgroundColor = "#E0D9D9";
    colorStyle.color = "#333333";
  }

  return (
    <Text
      style={{
        fontSize: 12,
        paddingBlock: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
        ...colorStyle,
      }}
    >
      {text}
    </Text>
  );
}
