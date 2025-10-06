import React from "react";
import { View } from "react-native";

export default function ProgressBar({ steps, currentStep }) {
  return (
    <View
      style={{
        flexDirection: "row",
        paddingHorizontal: 20,
        marginBottom: 40,
      }}
    >
      {steps.map((_, index) => (
        <View
          key={index}
          style={{
            flex: 1,
            height: 4,
            backgroundColor: index <= currentStep ? "#3B82F6" : "#E5E7EB",
            marginRight: index < steps.length - 1 ? 8 : 0,
            borderRadius: 2,
          }}
        />
      ))}
    </View>
  );
}
