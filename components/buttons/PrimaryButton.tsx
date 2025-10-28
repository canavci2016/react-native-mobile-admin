import React from "react";
import {
  TouchableWithoutFeedback,
  TouchableWithoutFeedbackProps,
} from "react-native";
import { Text } from "tamagui";

interface PrimaryButtonProps extends TouchableWithoutFeedbackProps {
  text: string;
  variant?: "outline" | "defualt";
  color?: "danger" | "success" | "warning" | "default";
}

type ButtonStyleProps = {
  backgroundColor?: string;
  color?: string;
  borderWidth?: number;
  borderColor?: string;
  fontSize?: number;
  borderRadius?: number;
};

export default function PrimaryButton({
  text,
  variant = "defualt",
  color = "default",
  ...props
}: PrimaryButtonProps) {
  const isOutlined = variant === "outline";
  const buttonStyle: ButtonStyleProps = {};

  if (color === "danger") {
    buttonStyle.backgroundColor = isOutlined ? "#FFFFFF" : "#E14C38";
    buttonStyle.color = isOutlined ? "#E14C38" : "#FFFFFF";
    buttonStyle.borderColor = isOutlined ? "#E14C38" : "#FFFFFF";
  } else if (color === "warning") {
    buttonStyle.backgroundColor = isOutlined ? "#FFFFFF" : "#FF9D00";
    buttonStyle.color = isOutlined ? "#FF9D00" : "#FFFFFF";
    buttonStyle.borderColor = isOutlined ? "#FF9D00" : "#FFFFFF";
  } else if (color === "success") {
    buttonStyle.backgroundColor = isOutlined ? "#FFFFFF" : "#4C763B";
    buttonStyle.color = isOutlined ? "#4C763B" : "#FFFFFF";
    buttonStyle.borderColor = isOutlined ? "#4C763B" : "#FFFFFF";
  } else if (color === "default") {
    buttonStyle.backgroundColor = isOutlined ? "#FFFFFF" : "#333333";
    buttonStyle.color = isOutlined ? "#333333" : "#FFFFFF";
    buttonStyle.borderColor = isOutlined ? "#333333" : "#FFFFFF";
  }

  if (isOutlined) {
    buttonStyle.borderWidth = 1;
  }

  return (
    <TouchableWithoutFeedback {...props}>
      <Text
        style={[
          {
            paddingBlock: 14,
            paddingHorizontal: 12,
            borderRadius: 8,
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          },
          buttonStyle,
          props.style as any,
        ]}
      >
        {text}
      </Text>
    </TouchableWithoutFeedback>
  );
}
