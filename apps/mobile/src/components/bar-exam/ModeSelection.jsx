import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  CheckCircle,
  BookOpen,
  Target,
  Trophy,
} from "lucide-react-native";

const PracticeModeCard = ({
  icon,
  title,
  subtitle,
  description,
  questionsAvailable,
  onPress,
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      padding: 20,
      marginBottom: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    }}
  >
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
      }}
    >
      {icon}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: "700", color: "#1F2937" }}>
          {title}
        </Text>
        <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 4 }}>
          {subtitle}
        </Text>
      </View>
    </View>
    <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: 20 }}>
      {description}
    </Text>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: "#F3F4F6",
      }}
    >
      <CheckCircle size={16} color="#10B981" />
      <Text style={{ fontSize: 12, color: "#10B981", marginLeft: 8 }}>
        {questionsAvailable}
      </Text>
    </View>
  </TouchableOpacity>
);

export default function ModeSelection({ startPracticeSession }) {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", padding: 20 }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "#1F2937",
            marginLeft: 16,
          }}
        >
          Bar Exam Practice
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 16,
            color: "#6B7280",
            marginBottom: 32,
            textAlign: "center",
          }}
        >
          Choose your practice mode to begin studying with AI-generated bar
          exam questions
        </Text>

        <PracticeModeCard
          onPress={() => startPracticeSession("MBE")}
          icon={
            <View
              style={{
                backgroundColor: "#EBF4FF",
                borderRadius: 12,
                padding: 12,
                marginRight: 16,
              }}
            >
              <Target size={24} color="#3B82F6" />
            </View>
          }
          title="MBE Practice"
          subtitle="Multiple choice questions • 90 seconds each"
          description="Practice with realistic multiple-choice questions covering all MBE subjects. Perfect for building speed and accuracy."
          questionsAvailable="400+ Questions Available"
        />

        <PracticeModeCard
          onPress={() => startPracticeSession("Essay")}
          icon={
            <View
              style={{
                backgroundColor: "#F0FDF4",
                borderRadius: 12,
                padding: 12,
                marginRight: 16,
              }}
            >
              <BookOpen size={24} color="#10B981" />
            </View>
          }
          title="Essay Questions"
          subtitle="Complex scenarios • 45 minutes each"
          description="Practice issue-spotting and legal analysis with comprehensive essay questions that mirror the actual bar exam format."
          questionsAvailable="84+ Questions Available"
        />

        <PracticeModeCard
          onPress={() => startPracticeSession("Performance Test")}
          icon={
            <View
              style={{
                backgroundColor: "#FDF4FF",
                borderRadius: 12,
                padding: 12,
                marginRight: 16,
              }}
            >
              <Trophy size={24} color="#8B5CF6" />
            </View>
          }
          title="Performance Tests"
          subtitle="Practical tasks • 90 minutes each"
          description="Master practical legal skills with realistic performance tests including memos, briefs, and client advisories."
          questionsAvailable="24+ Tests Available"
        />
      </ScrollView>
    </View>
  );
}
