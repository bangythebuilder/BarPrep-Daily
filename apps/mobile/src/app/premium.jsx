import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  Crown,
  Check,
  X,
  Archive,
  Calendar,
  Clock,
  BookOpen,
  ArrowLeft,
} from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LexMascot from "@/components/LexMascot";

const features = [
  {
    icon: Archive,
    title: "Full Archive Access",
    description: "Access all past rules and questions",
    free: false,
    premium: true,
  },
  {
    icon: BookOpen,
    title: "MEE Mini Module",
    description: "Short essay hypos with model outlines",
    free: false,
    premium: true,
  },
  {
    icon: Calendar,
    title: "Weekend Drills",
    description: "10-question practice sessions",
    free: false,
    premium: true,
  },
  {
    icon: Clock,
    title: "Custom Notification Times",
    description: "Set your preferred study reminders",
    free: false,
    premium: true,
  },
  {
    icon: Crown,
    title: "Two Rules Per Day",
    description: "Double your daily learning",
    free: false,
    premium: true,
  },
  {
    icon: Check,
    title: "Daily Rule & Question",
    description: "One rule with practice question",
    free: true,
    premium: true,
  },
];

const pricingPlans = [
  {
    id: "lifetime",
    title: "Lifetime Access",
    price: "$99",
    period: "one-time",
    description: "After 7-day free trial",
    popular: true,
    savings: "Never pay again!",
    trial: "Start with 7-day free trial",
  },
];

export default function PremiumScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState("lifetime");

  const handlePurchase = async () => {
    try {
      // Start free trial
      const response = await fetch("/api/stripe-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "start_trial",
          origin: "mobile-app",
        }),
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert(
          "🎉 Free Trial Started!",
          "Welcome to BarPrep Daily Premium! You now have 7 days of free access to all premium features. Enjoy your trial!",
          [
            {
              text: "Start Learning",
              onPress: async () => {
                await AsyncStorage.setItem("isPremium", "true");
                await AsyncStorage.setItem("trialEndDate", result.trialEndDate);
                router.back();
              },
            },
          ],
        );
      } else {
        Alert.alert(
          "Unable to Start Trial",
          result.error ||
            "You may have already used your free trial or have an active subscription.",
          [
            {
              text: "OK",
              onPress: () => {
                // Offer to create lifetime purchase instead
                Alert.alert(
                  "Upgrade to Lifetime Access",
                  "Get unlimited access to all premium features for just $99 one-time payment.",
                  [
                    { text: "Cancel", style: "cancel" },
                    {
                      text: "Purchase $99",
                      onPress: () => handleLifetimePurchase(),
                    },
                  ],
                );
              },
            },
          ],
        );
      }
    } catch (error) {
      console.error("Trial activation error:", error);
      Alert.alert("Error", "Failed to start trial. Please try again later.");
    }
  };

  const handleLifetimePurchase = async () => {
    try {
      const response = await fetch("/api/stripe-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_lifetime_checkout",
          origin:
            typeof window !== "undefined"
              ? window.location.origin
              : "http://localhost:3000",
        }),
      });

      const result = await response.json();

      if (result.success && result.checkoutUrl) {
        // In a real app, this would open the Stripe checkout
        // For now, simulate successful purchase
        Alert.alert(
          "Purchase Simulation",
          "This would normally open Stripe checkout. For demo purposes, we'll simulate a successful purchase.",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Simulate Purchase",
              onPress: async () => {
                // Simulate successful purchase
                await AsyncStorage.setItem("isPremium", "true");
                await AsyncStorage.setItem("hasLifetimeAccess", "true");
                Alert.alert(
                  "🎉 Lifetime Access Activated!",
                  "Welcome to BarPrep Daily Premium for life! You now have unlimited access to all features.",
                  [{ text: "Continue", onPress: () => router.back() }],
                );
              },
            },
          ],
        );
      } else {
        Alert.alert(
          "Error",
          "Failed to create checkout session. Please try again.",
        );
      }
    } catch (error) {
      console.error("Checkout error:", error);
      Alert.alert(
        "Error",
        "Failed to create checkout. Please try again later.",
      );
    }
  };

  const handleRestore = () => {
    Alert.alert("Restore Purchases", "No previous purchases found.", [
      { text: "OK" },
    ]);
  };

  const FeatureRow = ({ feature }) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 20,
      }}
    >
      <View
        style={{
          backgroundColor: "#F3F4F6",
          padding: 8,
          borderRadius: 8,
          marginRight: 16,
        }}
      >
        <feature.icon color="#6B7280" size={20} />
      </View>

      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#1F2937",
            marginBottom: 2,
          }}
        >
          {feature.title}
        </Text>
        <Text style={{ fontSize: 14, color: "#6B7280" }}>
          {feature.description}
        </Text>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View style={{ alignItems: "center", marginRight: 24 }}>
          <Text style={{ fontSize: 12, color: "#6B7280", marginBottom: 4 }}>
            Free
          </Text>
          {feature.free ? (
            <Check color="#10B981" size={20} />
          ) : (
            <X color="#EF4444" size={20} />
          )}
        </View>

        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 12, color: "#6B7280", marginBottom: 4 }}>
            Premium
          </Text>
          <Check color="#10B981" size={20} />
        </View>
      </View>
    </View>
  );

  const PricingCard = ({ plan }) => {
    const isSelected = selectedPlan === plan.id;

    return (
      <TouchableOpacity
        onPress={() => setSelectedPlan(plan.id)}
        style={{
          backgroundColor: isSelected ? "#3B82F6" : "#FFFFFF",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
          borderWidth: 2,
          borderColor: isSelected ? "#3B82F6" : "#E5E7EB",
          position: "relative",
        }}
      >
        {plan.popular && (
          <View
            style={{
              position: "absolute",
              top: -8,
              left: 20,
              backgroundColor: "#F59E0B",
              paddingHorizontal: 12,
              paddingVertical: 4,
              borderRadius: 12,
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: "600", color: "#FFFFFF" }}>
              Most Popular
            </Text>
          </View>
        )}

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 8,
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: isSelected ? "#FFFFFF" : "#1F2937",
                marginBottom: 4,
              }}
            >
              {plan.title}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: isSelected ? "#DBEAFE" : "#6B7280",
              }}
            >
              {plan.description}
            </Text>
          </View>

          <View style={{ alignItems: "flex-end" }}>
            <View style={{ flexDirection: "row", alignItems: "baseline" }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "700",
                  color: isSelected ? "#FFFFFF" : "#1F2937",
                }}
              >
                {plan.price}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: isSelected ? "#DBEAFE" : "#6B7280",
                  marginLeft: 2,
                }}
              >
                {plan.period}
              </Text>
            </View>
            {plan.savings && (
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: "#10B981",
                  marginTop: 2,
                }}
              >
                {plan.savings}
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            marginBottom: 32,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color="#6B7280" size={24} />
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1F2937",
              marginLeft: 16,
            }}
          >
            Upgrade to Premium
          </Text>
        </View>

        {/* Hero Section */}
        <View
          style={{
            alignItems: "center",
            paddingHorizontal: 20,
            marginBottom: 24,
          }}
        >
          <LexMascot level="partner" mood="excited" size={80} />

          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: "#1F2937",
              textAlign: "center",
              marginTop: 16,
              marginBottom: 8,
            }}
          >
            Help Lex Become a Judge!
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: "#6B7280",
              textAlign: "center",
              lineHeight: 24,
              marginBottom: 24,
            }}
          >
            With Premium, you'll unlock advanced features that help both you and
            Lex reach the highest levels of legal expertise.
          </Text>

          <View
            style={{
              backgroundColor: "#F59E0B",
              padding: 16,
              borderRadius: 20,
              marginBottom: 16,
            }}
          >
            <Crown color="#FFFFFF" size={32} />
          </View>

          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: "#1F2937",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            Start Your 7-Day Free Trial
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: "#6B7280",
              textAlign: "center",
              lineHeight: 24,
            }}
          >
            Try all premium features free for 7 days, then just $99 for lifetime
            access
          </Text>
        </View>

        {/* Features Comparison */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            marginHorizontal: 20,
            borderRadius: 16,
            marginBottom: 32,
            borderWidth: 1,
            borderColor: "#E5E7EB",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingVertical: 16,
              paddingHorizontal: 20,
              borderBottomWidth: 1,
              borderBottomColor: "#F3F4F6",
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#1F2937" }}>
              Features
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "500",
                  color: "#6B7280",
                  marginRight: 24,
                }}
              >
                Free
              </Text>
              <Text
                style={{ fontSize: 14, fontWeight: "500", color: "#6B7280" }}
              >
                Premium
              </Text>
            </View>
          </View>

          {features.map((feature, index) => (
            <FeatureRow key={index} feature={feature} />
          ))}
        </View>

        {/* Pricing Plans */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 16,
            }}
          >
            Simple Pricing
          </Text>

          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}

          {/* Free Trial Highlight */}
          <View
            style={{
              backgroundColor: "#3B82F6",
              borderRadius: 12,
              padding: 16,
              marginTop: 8,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#FFFFFF",
                textAlign: "center",
                marginBottom: 4,
              }}
            >
              🎉 Start with 7-Day FREE Trial
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#DBEAFE",
                textAlign: "center",
                lineHeight: 20,
              }}
            >
              Cancel anytime during trial. No charges until trial ends.
            </Text>
          </View>
        </View>

        {/* Testimonial */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            marginHorizontal: 20,
            borderRadius: 16,
            padding: 20,
            marginBottom: 32,
            borderWidth: 1,
            borderColor: "#E5E7EB",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              color: "#374151",
              fontStyle: "italic",
              lineHeight: 24,
              marginBottom: 12,
            }}
          >
            "BarPrep Daily helped me stay consistent with my studies. The daily
            rules and questions kept me sharp, and the lifetime access was the
            best investment I made."
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "600", color: "#6B7280" }}>
            — Sarah M., Bar Exam Passer
          </Text>
        </View>

        {/* Money Back Guarantee */}
        <View
          style={{
            backgroundColor: "#F0FDF4",
            marginHorizontal: 20,
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: "#BBF7D0",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#059669",
              marginBottom: 4,
            }}
          >
            7-Day Money Back Guarantee
          </Text>
          <Text style={{ fontSize: 14, color: "#059669", lineHeight: 20 }}>
            Not satisfied? Get a full refund within 7 days, no questions asked.
          </Text>
        </View>
      </ScrollView>

      {/* Fixed Bottom Purchase Button */}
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
        <TouchableOpacity
          onPress={handlePurchase}
          style={{
            backgroundColor: "#3B82F6",
            paddingVertical: 16,
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: "#FFFFFF",
              textAlign: "center",
            }}
          >
            Start 7-Day FREE Trial
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 12,
            color: "#6B7280",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Then $99 one-time payment. Cancel anytime during trial.
        </Text>

        <TouchableOpacity onPress={handleRestore}>
          <Text style={{ fontSize: 14, color: "#6B7280", textAlign: "center" }}>
            Restore Previous Purchase
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
