import React from "react";
import { View, Text } from "react-native";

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
      <View
        style={{
          backgroundColor: "#FFFFFF",
          padding: 24,
          borderRadius: 24,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 6,
        }}
      >
        <Text style={{ fontSize: 16, color: "#64748B", textAlign: "center" }}>
          Loading today's rule...
        </Text>
      </View>
    </View>
  );
}
