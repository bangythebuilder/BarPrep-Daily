import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { Share2 } from "lucide-react-native";

export function ShareButton() {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 16,
        marginTop: 20,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      <Share2 color="#64748B" size={18} />
      <Text
        style={{
          color: "#64748B",
          fontSize: 15,
          fontWeight: "500",
          marginLeft: 8,
        }}
      >
        Share Today's Rule
      </Text>
    </TouchableOpacity>
  );
}
