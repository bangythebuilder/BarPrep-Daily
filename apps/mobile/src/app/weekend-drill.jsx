import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Clock,
  Target,
  Award,
  CheckCircle,
  XCircle,
} from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
// Simplified trial management - will be implemented later

export default function WeekendDrillScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [drillData, setDrillData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState(null);
  const [userId, setUserId] = useState(null);

  // Trial manager for premium access check
  // TODO: Implement proper premium access checking
  const checkPremiumAccess = async (feature) => {
    // For now, allow access to all features
    return true;
  };

  useEffect(() => {
    checkPremiumAndInitialize();
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !isCompleted && drillData) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isCompleted) {
      handleSubmitDrill();
    }
  }, [timeLeft, isCompleted, drillData]);

  const checkPremiumAndInitialize = async () => {
    try {
      const hasAccess = await checkPremiumAccess("weekend_drill");
      if (hasAccess) {
        await initializeWeekendDrill();
      } else {
        // Premium access check will show trial page, then user will be redirected back
        setLoading(false);
      }
    } catch (error) {
      console.error("Error checking premium access:", error);
      setLoading(false);
    }
  };

  const initializeWeekendDrill = async () => {
    try {
      const currentUserId = await AsyncStorage.getItem("userId");
      if (!currentUserId) {
        Alert.alert("Error", "User not found");
        router.back();
        return;
      }

      setUserId(currentUserId);

      // Check if user already has a drill for today
      const today = new Date().toISOString().split("T")[0];
      let response = await fetch(
        `/api/weekend-drills?userId=${currentUserId}&date=${today}`,
      );

      if (response.ok) {
        const { data } = await response.json();

        if (data.completed) {
          // Show completed drill results
          setDrillData(data);
          setIsCompleted(true);
          // Would need to fetch results from backend
        } else {
          // Continue existing drill
          setDrillData(data);
          setAnswers(new Array(data.total_questions).fill(null));
        }
      } else {
        // Create new drill
        response = await fetch("/api/weekend-drills", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: currentUserId }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to create weekend drill");
        }

        const { data } = await response.json();
        setDrillData(data);
        setAnswers(new Array(data.total_questions).fill(null));
      }
    } catch (error) {
      console.error("Error initializing weekend drill:", error);
      Alert.alert("Error", error.message || "Failed to load weekend drill");
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < drillData.total_questions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmitDrill();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitDrill = async () => {
    try {
      const timeSpent = 600 - timeLeft; // Total time spent in seconds

      const response = await fetch("/api/weekend-drills", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          drillId: drillData.id,
          answers,
          timeSpentSeconds: timeSpent,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit drill");
      }

      const { data } = await response.json();
      setResults(data);
      setIsCompleted(true);
    } catch (error) {
      console.error("Error submitting drill:", error);
      Alert.alert("Error", "Failed to submit drill results");
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const getAnswerStyle = (answerIndex) => {
    if (answers[currentQuestion] === answerIndex) {
      return { backgroundColor: "#3B82F6", borderColor: "#3B82F6" };
    }
    return { backgroundColor: "#F9FAFB", borderColor: "#E5E7EB" };
  };

  const getAnswerTextStyle = (answerIndex) => {
    if (answers[currentQuestion] === answerIndex) {
      return { color: "#FFFFFF" };
    }
    return { color: "#374151" };
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FFFFFF",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 16, color: "#6B7280" }}>
          Loading weekend drill...
        </Text>
      </View>
    );
  }

  if (isCompleted && results) {
    return (
      <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
        <StatusBar style="dark" />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingTop: insets.top + 20,
            paddingBottom: insets.bottom + 20,
            paddingHorizontal: 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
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
              Weekend Drill Complete
            </Text>
          </View>

          {/* Results Summary */}
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 24,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: "#E5E7EB",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor:
                  results.accuracy >= 70 ? "#10B98120" : "#EF444420",
                padding: 16,
                borderRadius: 20,
                marginBottom: 16,
              }}
            >
              {results.accuracy >= 70 ? (
                <CheckCircle color="#10B981" size={32} />
              ) : (
                <Target color="#EF4444" size={32} />
              )}
            </View>

            <Text
              style={{
                fontSize: 32,
                fontWeight: "700",
                color: "#1F2937",
                marginBottom: 8,
              }}
            >
              {results.score}/{results.totalQuestions}
            </Text>

            <Text style={{ fontSize: 18, color: "#6B7280", marginBottom: 16 }}>
              {results.accuracy}% Accuracy
            </Text>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Clock color="#6B7280" size={16} />
              <Text style={{ fontSize: 14, color: "#6B7280", marginLeft: 4 }}>
                Completed in {formatTime(600 - timeLeft)}
              </Text>
            </View>
          </View>

          {/* Detailed Results */}
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 20,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1F2937",
                marginBottom: 16,
              }}
            >
              Question Results
            </Text>

            {results.results.map((result, index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingVertical: 12,
                  borderBottomWidth: index < results.results.length - 1 ? 1 : 0,
                  borderBottomColor: "#F3F4F6",
                }}
              >
                <View
                  style={{
                    backgroundColor: result.isCorrect
                      ? "#10B98120"
                      : "#EF444420",
                    padding: 6,
                    borderRadius: 6,
                    marginRight: 12,
                  }}
                >
                  {result.isCorrect ? (
                    <CheckCircle color="#10B981" size={16} />
                  ) : (
                    <XCircle color="#EF4444" size={16} />
                  )}
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "500",
                      color: "#1F2937",
                    }}
                  >
                    Question {index + 1}
                  </Text>
                  <Text style={{ fontSize: 14, color: "#6B7280" }}>
                    Your answer: {String.fromCharCode(65 + result.userAnswer)} •
                    Correct: {String.fromCharCode(65 + result.correctAnswer)}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Motivational Message */}
          <View
            style={{
              backgroundColor: results.accuracy >= 80 ? "#F0FDF4" : "#FEF3C7",
              borderRadius: 12,
              padding: 16,
              marginTop: 24,
              borderWidth: 1,
              borderColor: results.accuracy >= 80 ? "#BBF7D0" : "#FDE68A",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: results.accuracy >= 80 ? "#059669" : "#92400E",
                marginBottom: 4,
              }}
            >
              {results.accuracy >= 80 ? "Excellent Work!" : "Keep Practicing!"}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: results.accuracy >= 80 ? "#059669" : "#92400E",
                lineHeight: 20,
              }}
            >
              {results.accuracy >= 80
                ? "Great job on this weekend drill. You're well-prepared for the bar exam!"
                : "Review the topics you missed and try another drill next weekend."}
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  if (!drillData || !drillData.rules_json) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FFFFFF",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#1F2937",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Weekend Drill Unavailable
        </Text>
        <Text style={{ fontSize: 16, color: "#6B7280", textAlign: "center" }}>
          Weekend drills are available for premium users only.
        </Text>
      </View>
    );
  }

  const currentRule = drillData.rules_json[currentQuestion];
  const options = [
    currentRule.option_a,
    currentRule.option_b,
    currentRule.option_c,
    currentRule.option_d,
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 100,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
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
              Weekend Drill
            </Text>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Clock color="#EF4444" size={16} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#EF4444",
                marginLeft: 4,
              }}
            >
              {formatTime(timeLeft)}
            </Text>
          </View>
        </View>

        {/* Progress Indicator */}
        <View style={{ marginBottom: 32 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#1F2937" }}>
              Question {currentQuestion + 1} of {drillData.total_questions}
            </Text>
            <Text style={{ fontSize: 14, color: "#6B7280" }}>
              {currentRule.track}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#F3F4F6",
              height: 6,
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                backgroundColor: "#3B82F6",
                height: "100%",
                width: `${((currentQuestion + 1) / drillData.total_questions) * 100}%`,
                borderRadius: 3,
              }}
            />
          </View>
        </View>

        {/* Question */}
        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 16,
            padding: 24,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: "#E2E8F0",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 16,
            }}
          >
            {currentRule.title}
          </Text>

          <Text style={{ fontSize: 16, color: "#374151", lineHeight: 24 }}>
            {currentRule.question}
          </Text>
        </View>

        {/* Answer Options */}
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleAnswerSelect(index)}
            style={[
              {
                padding: 16,
                borderRadius: 12,
                borderWidth: 2,
                marginBottom: 12,
              },
              getAnswerStyle(index),
            ]}
          >
            <Text
              style={[
                { fontSize: 15, fontWeight: "500" },
                getAnswerTextStyle(index),
              ]}
            >
              {String.fromCharCode(65 + index)}. {option}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Navigation Buttons */}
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
          <TouchableOpacity
            onPress={handlePrevious}
            disabled={currentQuestion === 0}
            style={{
              backgroundColor: currentQuestion === 0 ? "#F3F4F6" : "#FFFFFF",
              paddingVertical: 12,
              paddingHorizontal: 24,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "500",
                color: currentQuestion === 0 ? "#9CA3AF" : "#374151",
              }}
            >
              Previous
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleNext}
            disabled={answers[currentQuestion] === null}
            style={{
              backgroundColor:
                answers[currentQuestion] !== null ? "#3B82F6" : "#D1D5DB",
              paddingVertical: 12,
              paddingHorizontal: 24,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#FFFFFF" }}>
              {currentQuestion === drillData.total_questions - 1
                ? "Submit"
                : "Next"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
