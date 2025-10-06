import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Target, BookOpen, Gavel, TrendingUp } from "lucide-react-native";
import { useQuiz } from "../../utils/quiz/useQuiz";
import QuizLoading from "@/components/quiz/QuizLoading";
import QuizSelection from "@/components/quiz/QuizSelection";
import QuizConfiguration from "@/components/quiz/QuizConfiguration";
import QuizInProgress from "@/components/quiz/QuizInProgress";
import QuizResults from "@/components/quiz/QuizResults";

export default function QuizScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [showQuizSelection, setShowQuizSelection] = useState(false);

  const {
    quizType,
    currentQuestion,
    questions,
    userAnswers,
    showResults,
    loading,
    isPremium,
    showConfiguration,
    selectedQuizType,
    getLexLevel,
    getLexMood,
    userAchievements,
    startRulesQuiz,
    startBarPrepQuiz,
    startAdvancedQuiz,
    startWeakAreaQuiz,
    startQuizWithConfig,
    goBackToSelection,
    handleAnswerSelect,
    handleNext,
    handlePrevious,
    restartQuiz,
    getScore,
    handleUpgradeToPremium,
  } = useQuiz();

  if (loading) {
    return <QuizLoading />;
  }

  if (showResults) {
    return (
      <QuizResults
        questions={questions}
        userAnswers={userAnswers}
        quizType={quizType}
        getScore={getScore}
        restartQuiz={() => {
          restartQuiz();
          setShowQuizSelection(false);
        }}
      />
    );
  }

  if (showConfiguration) {
    return (
      <QuizConfiguration
        quizType={selectedQuizType}
        onStartQuiz={startQuizWithConfig}
        onBack={goBackToSelection}
      />
    );
  }

  if (showQuizSelection && !quizType) {
    return (
      <QuizSelection
        getLexLevel={getLexLevel}
        getLexMood={getLexMood}
        userAchievements={userAchievements}
        isPremium={isPremium}
        startRulesQuiz={startRulesQuiz}
        startBarPrepQuiz={startBarPrepQuiz}
        startAdvancedQuiz={startAdvancedQuiz}
        startWeakAreaQuiz={startWeakAreaQuiz}
        handleUpgradeToPremium={handleUpgradeToPremium}
        onBack={() => setShowQuizSelection(false)}
      />
    );
  }

  if (quizType) {
    return (
      <QuizInProgress
        questions={questions}
        currentQuestion={currentQuestion}
        userAnswers={userAnswers}
        quizType={quizType}
        handleAnswerSelect={handleAnswerSelect}
        handleNext={handleNext}
        handlePrevious={handlePrevious}
        restartQuiz={() => {
          restartQuiz();
          setShowQuizSelection(false);
        }}
      />
    );
  }

  // Main selection screen
  return (
    <View
      style={{ flex: 1, backgroundColor: "#FAFBFC", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#1F2937",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Practice & Test Center
        </Text>

        <Text
          style={{
            fontSize: 16,
            color: "#6B7280",
            textAlign: "center",
            marginBottom: 32,
            lineHeight: 22,
          }}
        >
          Choose your practice mode to strengthen your legal knowledge and exam
          skills
        </Text>

        {/* Bar Exam Practice - Featured */}
        <TouchableOpacity
          onPress={() => router.push("/bar-exam-practice")}
          style={{
            backgroundColor: "#3B82F6",
            borderRadius: 20,
            padding: 24,
            marginBottom: 20,
            shadowColor: "#3B82F6",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                borderRadius: 16,
                padding: 12,
                marginRight: 16,
              }}
            >
              <Target size={32} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 20, fontWeight: "700", color: "#FFFFFF" }}
              >
                Bar Exam Practice
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "rgba(255, 255, 255, 0.9)",
                  marginTop: 4,
                }}
              >
                Full MBE, Essay & Performance Test preparation
              </Text>
            </View>
          </View>

          <Text
            style={{
              fontSize: 15,
              color: "rgba(255, 255, 255, 0.9)",
              lineHeight: 22,
              marginBottom: 16,
            }}
          >
            Practice with 500+ AI-generated bar exam questions covering all
            subjects and formats. Includes detailed explanations and performance
            tracking.
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 16,
              borderTopWidth: 1,
              borderTopColor: "rgba(255, 255, 255, 0.2)",
            }}
          >
            <Text style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.8)" }}>
              ✓ 400+ MBE Questions
            </Text>
            <Text style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.8)" }}>
              ✓ 84+ Essay Questions
            </Text>
            <Text style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.8)" }}>
              ✓ 24+ Performance Tests
            </Text>
          </View>
        </TouchableOpacity>

        {/* Daily Rules Quiz */}
        <TouchableOpacity
          onPress={() => setShowQuizSelection(true)}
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
            borderWidth: 2,
            borderColor: "#F3F4F6",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <View
              style={{
                backgroundColor: "#F0FDF4",
                borderRadius: 12,
                padding: 12,
                marginRight: 16,
              }}
            >
              <Gavel size={24} color="#10B981" />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 18, fontWeight: "700", color: "#1F2937" }}
              >
                Rules-Based Quizzes
              </Text>
              <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 4 }}>
                Customizable practice • Adaptive difficulty
              </Text>
            </View>
          </View>

          <Text
            style={{
              fontSize: 14,
              color: "#4B5563",
              lineHeight: 20,
              marginBottom: 12,
            }}
          >
            Fully customizable practice sessions with question count, topic
            selection, difficulty levels, timing options, and answer display
            preferences.
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: "#F3F4F6",
            }}
          >
            <BookOpen size={16} color="#10B981" />
            <Text style={{ fontSize: 12, color: "#10B981", marginLeft: 8 }}>
              Configurable settings & immediate feedback options
            </Text>
          </View>
        </TouchableOpacity>

        {/* Study Tips */}
        <View
          style={{
            backgroundColor: "#FEF3C7",
            borderRadius: 16,
            padding: 20,
            marginTop: 16,
            borderLeftWidth: 4,
            borderLeftColor: "#F59E0B",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <TrendingUp size={20} color="#D97706" />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#92400E",
                marginLeft: 8,
              }}
            >
              Pro Tips
            </Text>
          </View>

          <Text style={{ fontSize: 14, color: "#78350F", lineHeight: 20 }}>
            • Start with Bar Exam practice for comprehensive preparation{"\n"}•
            Use Rules quizzes with custom settings to target specific areas
            {"\n"}• Configure immediate feedback to learn faster{"\n"}• Set time
            limits to simulate exam conditions{"\n"}• Mix different practice
            modes for best results
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
