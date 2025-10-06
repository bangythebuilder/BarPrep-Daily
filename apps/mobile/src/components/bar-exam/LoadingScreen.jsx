import React from "react";
import { View, Text } from "react-native";
import { Brain } from "lucide-react-native";

export default function LoadingScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FAFBFC",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Brain size={48} color="#3B82F6" />
      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
          color: "#1F2937",
          marginTop: 16,
        }}
      >
        Loading Questions...
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#6B7280",
          marginTop: 8,
        }}
      >
        Preparing your practice session
      </Text>
    </View>
  );
}
