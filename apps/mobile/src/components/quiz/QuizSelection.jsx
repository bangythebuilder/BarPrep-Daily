import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import {
  BookOpen,
  Target,
  Settings,
  Brain,
  TrendingUp,
  ArrowLeft,
} from "lucide-react-native";
import LexMascot from "@/components/LexMascot";
import AchievementBadge from "@/components/AchievementBadge";
import PremiumCard from "@/components/PremiumCard";
import QuizTypeCard from "@/components/quiz/QuizTypeCard";

export default function QuizSelection({
  getLexLevel,
  getLexMood,
  userAchievements,
  isPremium,
  startRulesQuiz,
  startBarPrepQuiz,
  startAdvancedQuiz,
  startWeakAreaQuiz,
  handleUpgradeToPremium,
  onBack,
}) {
  const insets = useSafeAreaInsets();

  const navigateToSettings = () => {
    router.push("/settings");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <StatusBar style="dark" />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 20,
          paddingBottom: 20,
          backgroundColor: "#FFFFFF",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <TouchableOpacity
            onPress={onBack}
            style={{
              backgroundColor: "#F1F5F9",
              padding: 10,
              borderRadius: 12,
              marginRight: 16,
            }}
          >
            <ArrowLeft color="#64748B" size={20} />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: "700",
                color: "#1E293B",
              }}
            >
              Rules Quiz
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Achievements Row */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 16,
            marginBottom: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.04,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: 12,
            }}
          >
            Quiz Achievements
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <AchievementBadge
              type="perfect_week"
              unlocked={userAchievements.perfect_week}
              size="small"
            />
            <AchievementBadge
              type="quiz_champion"
              unlocked={userAchievements.quiz_champion}
              size="small"
            />
            <AchievementBadge
              type="subject_master"
              unlocked={userAchievements.subject_master}
              size="small"
            />
            <AchievementBadge
              type="study_streak"
              unlocked={userAchievements.study_streak}
              size="small"
            />
            <AchievementBadge
              type="scholar"
              unlocked={userAchievements.scholar}
              size="small"
            />
          </View>
        </View>

        {/* Quiz Type Selection */}
        <View style={{ gap: 20 }}>
          <QuizTypeCard
            onPress={startRulesQuiz}
            icon={
              <View
                style={{
                  backgroundColor: "#EEF2FF",
                  padding: 12,
                  borderRadius: 16,
                  marginRight: 16,
                }}
              >
                <BookOpen color="#4F46E5" size={24} />
              </View>
            }
            title="Rules Quiz"
            subtitle="Test your knowledge of law rules"
            description="Practice with questions generated from the rules you've been studying. Perfect for reinforcing your daily learning."
            tags={[
              {
                text: "10 Questions",
                bgColor: "#FEF3C7",
                textColor: "#92400E",
              },
              {
                text: "Mixed Topics",
                bgColor: "#DBEAFE",
                textColor: "#1E40AF",
              },
            ]}
          />
          <QuizTypeCard
            onPress={startBarPrepQuiz}
            icon={
              <View
                style={{
                  backgroundColor: "#FECACA",
                  padding: 12,
                  borderRadius: 16,
                  marginRight: 16,
                }}
              >
                <Target color="#DC2626" size={24} />
              </View>
            }
            title="Bar Exam Practice"
            subtitle="Real bar exam style questions"
            description="Experience actual bar exam format questions with detailed explanations. Prepare for the real thing."
            tags={[
              { text: "Exam Format", bgColor: "#FED7D7", textColor: "#C53030" },
              { text: "Challenging", bgColor: "#FECACA", textColor: "#991B1B" },
            ]}
          />

          <QuizTypeCard
            onPress={startAdvancedQuiz}
            icon={
              <View
                style={{
                  backgroundColor: "#FEF3C7",
                  padding: 12,
                  borderRadius: 16,
                  marginRight: 16,
                }}
              >
                <TrendingUp color="#F59E0B" size={24} />
              </View>
            }
            title="Advanced Analytics"
            subtitle="Personalized weak area focus"
            description="Get unlimited practice tests with detailed analytics showing your weak areas and progress over time."
            tags={[
              { text: "Unlimited", bgColor: "#FEF3C7", textColor: "#92400E" },
              {
                text: isPremium ? "Premium" : "Premium Required",
                bgColor: "#F3E8FF",
                textColor: "#7C3AED",
              },
            ]}
            isPremiumFeature={true}
            isPremiumUser={isPremium}
            borderColor="#F59E0B"
          />

          <QuizTypeCard
            onPress={startWeakAreaQuiz}
            icon={
              <View
                style={{
                  backgroundColor: "#F3E8FF",
                  padding: 12,
                  borderRadius: 16,
                  marginRight: 16,
                }}
              >
                <Brain color="#8B5CF6" size={24} />
              </View>
            }
            title="Weak Area Focus"
            subtitle="Target your problem areas"
            description="AI-powered quiz generation focusing on topics where you need the most improvement."
            tags={[
              { text: "AI-Powered", bgColor: "#F3E8FF", textColor: "#7C3AED" },
              {
                text: isPremium ? "Personalized" : "Premium Required",
                bgColor: "#DBEAFE",
                textColor: "#1E40AF",
              },
            ]}
            isPremiumFeature={true}
            isPremiumUser={isPremium}
            borderColor="#8B5CF6"
          />

          {!isPremium && (
            <PremiumCard onUpgrade={handleUpgradeToPremium} compact={true} />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
