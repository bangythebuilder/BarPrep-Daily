import React from "react";
import { View, Text } from "react-native";

export default function QuickAccess({ activeTab }) {
  const isCases = activeTab === "cases";
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: "#1E293B",
          marginBottom: 16,
        }}
      >
        {isCases ? "Legal Research Tools" : "Study Resources"}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#64748B",
          lineHeight: 20,
          textAlign: "center",
        }}
      >
        Use the search bar above to find{" "}
        {isCases
          ? "legal cases and precedents"
          : "legal books and study materials"}{" "}
        related to your bar exam preparation.
      </Text>
    </View>
  );
}
