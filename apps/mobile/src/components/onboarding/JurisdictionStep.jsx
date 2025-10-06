import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { jurisdictions } from "../../utils/onboarding/constants";

export default function JurisdictionStep({ jurisdiction, setJurisdiction }) {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 18,
          color: "#6B7280",
          textAlign: "center",
          marginBottom: 32,
        }}
      >
        Some rules vary by state. We'll include relevant state-specific
        information when available.
      </Text>

      <ScrollView
        style={{ maxHeight: 400 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {jurisdictions.map((state) => (
            <TouchableOpacity
              key={state}
              onPress={() => setJurisdiction(state)}
              style={{
                backgroundColor: jurisdiction === state ? "#3B82F6" : "#FFFFFF",
                borderWidth: 1,
                borderColor: jurisdiction === state ? "#3B82F6" : "#E5E7EB",
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 10,
                marginBottom: 8,
              }}
            >
              <Text
                style={{
                  color: jurisdiction === state ? "#FFFFFF" : "#6B7280",
                  fontSize: 14,
                  fontWeight: "500",
                }}
              >
                {state}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
