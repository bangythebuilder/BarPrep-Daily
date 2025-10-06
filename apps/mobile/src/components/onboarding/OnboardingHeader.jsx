import React from "react";
import { View, Text } from "react-native";

export default function OnboardingHeader({ step }) {
  const Icon = step.icon;
  return (
    <View
      style={{
        alignItems: "center",
        marginBottom: 40,
        paddingHorizontal: 20,
      }}
    >
      <View
        style={{
          backgroundColor: "#3B82F620",
          padding: 12,
          borderRadius: 12,
          marginBottom: 16,
        }}
      >
        <Icon color="#3B82F6" size={24} />
      </View>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        {step.title}
      </Text>
      <Text style={{ fontSize: 16, color: "#6B7280", textAlign: "center" }}>
        {step.subtitle}
      </Text>
    </View>
  );
}
