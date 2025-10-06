import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  Crown,
  Check,
  ArrowLeft,
  BookOpen,
  Scale,
  Search,
  Star,
  Users,
  Shield,
  Smartphone,
  X,
} from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import useUser from "@/utils/auth/useUser"; // Fixed import path

const valueProps = [
  {
    icon: Scale,
    title: "1000+ Legal Rules",
    description: "All major bar exam subjects covered",
    color: "#3B82F6",
  },
  {
    icon: BookOpen,
    title: "Real Exam Questions",
    description: "MBE, State Essays, Performance Tests",
    color: "#10B981",
  },
  {
    icon: Search,
    title: "Legal Research",
    description: "50+ jurisdictions and case law",
    color: "#F59E0B",
  },
];

const testimonials = [
  {
    text: "I went from struggling to scoring in the 90th percentile just by doing one rule daily",
    author: "Sarah M.",
    location: "passed NY bar",
    rating: 5,
  },
  {
    text: "The research feature saved me hours during bar prep. Worth every penny!",
    author: "Michael R.",
    location: "passed CA bar",
    rating: 5,
  },
  {
    text: "Weekend drills helped me identify my weak areas and improve quickly",
    author: "Jessica L.",
    location: "passed TX bar",
    rating: 5,
  },
];

const trialFeatures = [
  "7 days completely FREE",
  "All premium features unlocked",
  "Cancel anytime - no commitment",
  "Join 10,000+ successful students",
  "Access to weekend practice drills",
  "Complete legal research database",
  "Custom notification scheduling",
];

const trustSignals = [
  { icon: Shield, text: "Secure payment" },
  { icon: Smartphone, text: "Works on all devices" },
  { icon: Star, text: "4.9/5 rating" },
  { icon: Users, text: "10,000+ users" },
];

export default function TrialScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: user } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Rotate testimonials every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleStartTrial = async () => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = await fetch("/api/stripe-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "start_trial",
          origin: "mobile-trial-page",
          user_id: user?.id,
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Store trial status locally
        await AsyncStorage.setItem("isPremium", "true");
        await AsyncStorage.setItem("trialStartDate", new Date().toISOString());
        await AsyncStorage.setItem("trialEndDate", result.trialEndDate);
        await AsyncStorage.setItem("isTrialActive", "true");

        Alert.alert(
          "🎉 Welcome to Your FREE Trial!",
          "You now have 7 days of unlimited access to all premium features. Start exploring and ace your bar exam!",
          [
            {
              text: "Start Learning",
              onPress: () => {
                // Navigate back to the app
                router.replace("/(tabs)/today");
              },
            },
          ],
        );
      } else {
        Alert.alert(
          "Trial Unavailable",
          result.error ||
            "You may have already used your free trial. Upgrade to lifetime access for $99.",
          [
            { text: "Maybe Later", style: "cancel" },
            {
              text: "View Pricing",
              onPress: () => router.push("/premium"),
            },
          ],
        );
      }
    } catch (error) {
      console.error("Trial activation error:", error);
      Alert.alert(
        "Connection Error",
        "Unable to start your trial right now. Please check your internet connection and try again.",
        [{ text: "OK" }],
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleMaybeLater = () => {
    router.back();
  };

  const ValueProp = ({ item, index }) => (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        marginRight: index < valueProps.length - 1 ? 16 : 0,
        minWidth: 200,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#E5E7EB",
      }}
    >
      <View
        style={{
          backgroundColor: `${item.color}15`,
          padding: 12,
          borderRadius: 12,
          marginBottom: 12,
        }}
      >
        <item.icon color={item.color} size={24} />
      </View>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 4,
        }}
      >
        {item.title}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#6B7280",
          textAlign: "center",
          lineHeight: 20,
        }}
      >
        {item.description}
      </Text>
    </View>
  );

  const TestimonialCard = ({ testimonial }) => (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        borderWidth: 1,
        borderColor: "#E5E7EB",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          marginBottom: 12,
        }}
      >
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} color="#F59E0B" fill="#F59E0B" size={16} />
        ))}
      </View>
      <Text
        style={{
          fontSize: 16,
          color: "#374151",
          fontStyle: "italic",
          lineHeight: 24,
          marginBottom: 12,
        }}
      >
        "{testimonial.text}"
      </Text>
      <Text
        style={{
          fontSize: 14,
          fontWeight: "600",
          color: "#6B7280",
        }}
      >
        — {testimonial.author}, {testimonial.location}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            marginBottom: 32,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color="#6B7280" size={24} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleMaybeLater}>
            <X color="#6B7280" size={24} />
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View
          style={{
            alignItems: "center",
            paddingHorizontal: 20,
            marginBottom: 32,
          }}
        >
          <View
            style={{
              backgroundColor: "#3B82F6",
              padding: 20,
              borderRadius: 20,
              marginBottom: 16,
            }}
          >
            <Text style={{ fontSize: 32, textAlign: "center" }}>🎯</Text>
          </View>

          <Text
            style={{
              fontSize: 18,
              color: "#6B7280",
              textAlign: "center",
              lineHeight: 26,
              marginBottom: 16,
              paddingHorizontal: 10,
            }}
          >
            "Students who study at least one rule per day score{" "}
            <Text style={{ fontWeight: "700", color: "#3B82F6" }}>
              20% higher
            </Text>{" "}
            than those who wait to begin studying!"
          </Text>

          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: "#1F2937",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            Start Your 7-Day FREE Trial
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: "#6B7280",
              textAlign: "center",
              lineHeight: 24,
            }}
          >
            Transform your bar prep with daily practice that actually works
          </Text>
        </View>

        {/* Value Props Carousel */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 8,
          }}
          style={{ marginBottom: 32 }}
        >
          {valueProps.map((item, index) => (
            <ValueProp key={index} item={item} index={index} />
          ))}
        </ScrollView>

        {/* Social Proof - Rotating Testimonials */}
        <View style={{ marginBottom: 32 }}>
          <TestimonialCard testimonial={testimonials[currentTestimonial]} />

          {/* Testimonial Dots */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 16,
            }}
          >
            {testimonials.map((_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setCurrentTestimonial(index)}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor:
                    index === currentTestimonial ? "#3B82F6" : "#D1D5DB",
                  marginHorizontal: 4,
                }}
              />
            ))}
          </View>
        </View>

        {/* Trial Details */}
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
              fontSize: 20,
              fontWeight: "700",
              color: "#1F2937",
              textAlign: "center",
              marginBottom: 16,
            }}
          >
            What You Get FREE for 7 Days
          </Text>

          {trialFeatures.map((feature, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <View
                style={{
                  backgroundColor: "#10B98115",
                  padding: 4,
                  borderRadius: 8,
                  marginRight: 12,
                }}
              >
                <Check color="#10B981" size={16} />
              </View>
              <Text
                style={{
                  fontSize: 16,
                  color: "#374151",
                  flex: 1,
                }}
              >
                {feature}
              </Text>
            </View>
          ))}
        </View>

        {/* Trust Signals */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            paddingHorizontal: 20,
            marginBottom: 32,
          }}
        >
          {trustSignals.map((signal, index) => (
            <View key={index} style={{ alignItems: "center" }}>
              <signal.icon color="#6B7280" size={20} />
              <Text
                style={{
                  fontSize: 12,
                  color: "#6B7280",
                  marginTop: 4,
                  textAlign: "center",
                }}
              >
                {signal.text}
              </Text>
            </View>
          ))}
        </View>

        {/* Final CTA Section */}
        <View
          style={{
            backgroundColor: "#F0F9FF",
            marginHorizontal: 20,
            borderRadius: 16,
            padding: 20,
            borderWidth: 1,
            borderColor: "#BAE6FD",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#1E40AF",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            No Risk, All Reward
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: "#1E40AF",
              textAlign: "center",
              lineHeight: 20,
            }}
          >
            Cancel anytime during your 7-day trial with no charges. After trial,
            just $9.99/month or $99 lifetime.
          </Text>
        </View>
      </ScrollView>

      {/* Fixed Bottom CTA */}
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
          onPress={handleStartTrial}
          disabled={isLoading}
          style={{
            backgroundColor: isLoading ? "#9CA3AF" : "#3B82F6",
            paddingVertical: 18,
            borderRadius: 12,
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#FFFFFF",
              textAlign: "center",
            }}
          >
            {isLoading ? "Starting Trial..." : "Start My FREE Trial - $0 Today"}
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
          Then $9.99/month • Cancel anytime
        </Text>

        <TouchableOpacity onPress={handleMaybeLater}>
          <Text
            style={{
              fontSize: 14,
              color: "#6B7280",
              textAlign: "center",
              textDecorationLine: "underline",
            }}
          >
            Maybe later
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
