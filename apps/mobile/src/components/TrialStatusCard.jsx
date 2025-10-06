import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Crown, Calendar, Clock } from "lucide-react-native";
// Simplified trial status - will be implemented later
export default function TrialStatusCard() {
  const router = useRouter();
  const isPremium = false; // TODO: Implement proper premium status
  const isTrialActive = false;
  const hasLifetimeAccess = false;
  const getTrialDaysRemaining = () => 0;

  if (!isPremium) {
    return (
      <TouchableOpacity
        onPress={() => router.push("/trial")}
        style={{
          backgroundColor: "#3B82F6",
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "#FFFFFF20",
            padding: 12,
            borderRadius: 12,
            marginRight: 16,
          }}
        >
          <Crown color="#FFFFFF" size={24} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "#FFFFFF",
              marginBottom: 4,
            }}
          >
            Start Your Free Trial
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#DBEAFE",
              lineHeight: 20,
            }}
          >
            Get 7 days of premium features for free
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  if (hasLifetimeAccess) {
    return (
      <View
        style={{
          backgroundColor: "#F59E0B",
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "#FFFFFF20",
            padding: 12,
            borderRadius: 12,
            marginRight: 16,
          }}
        >
          <Crown color="#FFFFFF" size={24} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "#FFFFFF",
              marginBottom: 4,
            }}
          >
            Lifetime Premium
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#FEF3C7",
              lineHeight: 20,
            }}
          >
            You have unlimited access to all features
          </Text>
        </View>
      </View>
    );
  }

  if (isTrialActive) {
    const daysRemaining = getTrialDaysRemaining();

    return (
      <View
        style={{
          backgroundColor: daysRemaining <= 2 ? "#F59E0B" : "#10B981",
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "#FFFFFF20",
            padding: 12,
            borderRadius: 12,
            marginRight: 16,
          }}
        >
          <Calendar color="#FFFFFF" size={24} />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "#FFFFFF",
              marginBottom: 4,
            }}
          >
            Free Trial Active
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#FFFFFF80",
              lineHeight: 20,
            }}
          >
            {daysRemaining} day{daysRemaining !== 1 ? "s" : ""} remaining
            {daysRemaining <= 2 && " • Upgrade to keep access"}
          </Text>
        </View>
        {daysRemaining <= 2 && (
          <TouchableOpacity
            onPress={() => router.push("/premium")}
            style={{
              backgroundColor: "#FFFFFF",
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 8,
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: daysRemaining <= 2 ? "#F59E0B" : "#10B981",
              }}
            >
              Upgrade
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  // This shouldn't happen, but just in case
  return null;
}
