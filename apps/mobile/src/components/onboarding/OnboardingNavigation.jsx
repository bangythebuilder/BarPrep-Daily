import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowRight } from "lucide-react-native";

export default function OnboardingNavigation({
  currentStep,
  steps,
  handleBack,
  handleNext,
  canProceed,
}) {
  const insets = useSafeAreaInsets();
  const isLastStep = currentStep === steps.length - 1;

  return (
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#FFFFFF",
        paddingTop: 16,
        paddingBottom: insets.bottom + 16,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
      }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        {currentStep > 0 ? (
          <TouchableOpacity
            onPress={handleBack}
            style={{
              paddingVertical: 12,
              paddingHorizontal: 24,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 16, color: "#6B7280", fontWeight: "500" }}>
              Back
            </Text>
          </TouchableOpacity>
        ) : (
          <View />
        )}

        <TouchableOpacity
          onPress={handleNext}
          disabled={!canProceed()}
          style={{
            backgroundColor: canProceed() ? "#3B82F6" : "#D1D5DB",
            paddingVertical: 12,
            paddingHorizontal: 24,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#FFFFFF",
              marginRight: isLastStep ? 0 : 8,
            }}
          >
            {isLastStep ? "Get Started" : "Next"}
          </Text>
          {!isLastStep && <ArrowRight color="#FFFFFF" size={16} />}
        </TouchableOpacity>
      </View>
    </View>
  );
}
