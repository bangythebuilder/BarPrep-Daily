import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Flame,
  Target,
  Calendar,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
  Trophy,
} from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = async () => {
    try {
      const currentUserId = await AsyncStorage.getItem("userId");
      if (!currentUserId) {
        setLoading(false);
        return;
      }

      setUserId(currentUserId);

      const response = await fetch(
        `/api/user/progress?userId=${currentUserId}`,
      );
      if (!response.ok) {
        throw new Error("Failed to load progress data");
      }

      const { data } = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error loading progress data:", error);
      Alert.alert("Error", "Failed to load progress data");
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({
    icon: Icon,
    title,
    value,
    subtitle,
    color = "#3B82F6",
    variant = "default",
  }) => (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 6,
        ...(variant === "featured" && {
          backgroundColor: color,
        }),
      }}
    >
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        <View
          style={{
            backgroundColor:
              variant === "featured" ? "rgba(255,255,255,0.2)" : color + "15",
            padding: 10,
            borderRadius: 12,
            marginRight: 12,
          }}
        >
          <Icon color={variant === "featured" ? "#FFFFFF" : color} size={20} />
        </View>
        <Text
          style={{
            fontSize: 14,
            color: variant === "featured" ? "rgba(255,255,255,0.8)" : "#64748B",
            fontWeight: "500",
          }}
        >
          {title}
        </Text>
      </View>

      <Text
        style={{
          fontSize: 32,
          fontWeight: "700",
          color: variant === "featured" ? "#FFFFFF" : "#1E293B",
          marginBottom: 4,
        }}
      >
        {value}
      </Text>

      {subtitle && (
        <Text
          style={{
            fontSize: 14,
            color: variant === "featured" ? "rgba(255,255,255,0.7)" : "#64748B",
          }}
        >
          {subtitle}
        </Text>
      )}
    </View>
  );

  const TrackProgressBar = ({ track }) => {
    const percentage =
      track.total > 0 ? (track.completed / track.total) * 100 : 0;

    // Updated color palette - softer, more calming
    const trackColors = {
      Evidence: "#6366F1",
      Contracts: "#10B981",
      Torts: "#F59E0B",
      "Criminal Law": "#EF4444",
      Property: "#8B5CF6",
      "Constitutional Law": "#06B6D4",
      "MEE Mini": "#EC4899",
    };

    const color = trackColors[track.name] || "#64748B";

    return (
      <View style={{ marginBottom: 20 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}>
            {track.name}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={{ fontSize: 14, color: "#64748B", marginRight: 6 }}>
              {track.completed}/{track.total}
            </Text>
            {percentage === 100 && <CheckCircle color={color} size={16} />}
          </View>
        </View>

        <View
          style={{
            backgroundColor: "#F1F5F9",
            height: 10,
            borderRadius: 6,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              backgroundColor: color,
              height: "100%",
              width: `${Math.min(percentage, 100)}%`,
              borderRadius: 6,
            }}
          />
        </View>

        <Text style={{ fontSize: 12, color: "#64748B", marginTop: 6 }}>
          {Math.round(percentage)}% complete
        </Text>
      </View>
    );
  };

  const AchievementItem = ({ achievement }) => {
    const achievementConfig = {
      streak_7: { icon: Flame, title: "7-Day Streak", color: "#F59E0B" },
      streak_10: { icon: Flame, title: "10-Day Streak", color: "#F59E0B" },
      streak_30: { icon: Flame, title: "30-Day Streak", color: "#F59E0B" },
      accuracy_80: { icon: Target, title: "High Accuracy", color: "#10B981" },
      rules_50: {
        icon: TrendingUp,
        title: "50 Rules Studied",
        color: "#3B82F6",
      },
      rules_100: {
        icon: TrendingUp,
        title: "100 Rules Studied",
        color: "#3B82F6",
      },
      weekend_perfect: {
        icon: Award,
        title: "Perfect Weekend Drill",
        color: "#8B5CF6",
      },
      first_weekend_drill: {
        icon: Calendar,
        title: "First Weekend Drill",
        color: "#06B6D4",
      },
    };

    const config = achievementConfig[achievement.achievement_type] || {
      icon: Award,
      title: achievement.achievement_type,
      color: "#64748B",
    };

    const Icon = config.icon;

    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 16,
          backgroundColor: "#F8FAFC",
          padding: 16,
          borderRadius: 16,
        }}
      >
        <View
          style={{
            backgroundColor: config.color + "15",
            padding: 10,
            borderRadius: 12,
            marginRight: 16,
          }}
        >
          <Icon color={config.color} size={18} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: "600", color: "#1E293B" }}>
            {config.title}
          </Text>
          <Text style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>
            Earned {new Date(achievement.earned_at).toLocaleDateString()}
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FAFBFC",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "#FFFFFF",
            padding: 24,
            borderRadius: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 6,
          }}
        >
          <Text style={{ fontSize: 16, color: "#64748B", textAlign: "center" }}>
            Loading progress...
          </Text>
        </View>
      </View>
    );
  }

  if (!stats) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FAFBFC",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
        }}
      >
        <View
          style={{
            backgroundColor: "#FFFFFF",
            padding: 32,
            borderRadius: 24,
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 6,
            maxWidth: 300,
          }}
        >
          <Trophy color="#94A3B8" size={48} style={{ marginBottom: 16 }} />
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: "#1E293B",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            No Progress Data
          </Text>
          <Text
            style={{
              fontSize: 15,
              color: "#64748B",
              textAlign: "center",
              lineHeight: 22,
            }}
          >
            Start studying to see your progress here!
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text
          style={{
            fontSize: 32,
            fontWeight: "700",
            color: "#1E293B",
            marginBottom: 8,
          }}
        >
          Progress
        </Text>
        <Text style={{ fontSize: 16, color: "#64748B", marginBottom: 28 }}>
          Track your bar exam preparation journey
        </Text>

        {/* Exam Countdown - Featured Card */}
        {stats.daysLeft !== null && stats.daysLeft !== undefined && (
          <View
            style={{
              backgroundColor: "#1E293B",
              borderRadius: 24,
              padding: 28,
              marginBottom: 24,
              alignItems: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.15,
              shadowRadius: 16,
              elevation: 8,
            }}
          >
            <Clock color="#FFFFFF" size={36} style={{ marginBottom: 16 }} />
            <Text
              style={{
                fontSize: 42,
                fontWeight: "700",
                color: "#FFFFFF",
                marginBottom: 8,
              }}
            >
              {stats.daysLeft}
            </Text>
            <Text
              style={{ fontSize: 16, color: "#94A3B8", textAlign: "center" }}
            >
              days until bar exam
            </Text>
          </View>
        )}

        {/* Stats Grid - Updated Design */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <View style={{ flex: 1, marginRight: 10 }}>
            <StatCard
              icon={Flame}
              title="Current Streak"
              value={stats.currentStreak}
              subtitle="days in a row"
              color="#F59E0B"
            />
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <StatCard
              icon={Award}
              title="Best Streak"
              value={stats.longestStreak}
              subtitle="personal record"
              color="#8B5CF6"
            />
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <View style={{ flex: 1, marginRight: 10 }}>
            <StatCard
              icon={Target}
              title="Accuracy"
              value={`${stats.accuracy}%`}
              subtitle={`${stats.correctAnswers}/${stats.totalRulesStudied} correct`}
              color="#10B981"
            />
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <StatCard
              icon={TrendingUp}
              title="Total Rules"
              value={stats.totalRulesStudied}
              subtitle="rules studied"
              color="#3B82F6"
            />
          </View>
        </View>

        {/* Weekly Goal - Enhanced Design */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            padding: 24,
            marginBottom: 24,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 6,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <View
              style={{
                backgroundColor: "#EEF2FF",
                padding: 10,
                borderRadius: 12,
                marginRight: 12,
              }}
            >
              <Calendar color="#6366F1" size={20} />
            </View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1E293B",
              }}
            >
              Weekly Goal
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text style={{ fontSize: 16, color: "#475569" }}>
              {stats.weeklyProgress} of {stats.weeklyGoal} days
            </Text>
            <Text style={{ fontSize: 14, color: "#64748B", fontWeight: "600" }}>
              {Math.round((stats.weeklyProgress / stats.weeklyGoal) * 100)}%
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#F1F5F9",
              height: 10,
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                backgroundColor: "#6366F1",
                height: "100%",
                width: `${Math.min((stats.weeklyProgress / stats.weeklyGoal) * 100, 100)}%`,
                borderRadius: 6,
              }}
            />
          </View>
        </View>

        {/* Track Progress - Enhanced Design */}
        {stats.trackProgress && stats.trackProgress.length > 0 && (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 20,
              padding: 24,
              marginBottom: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
              elevation: 6,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1E293B",
                marginBottom: 24,
              }}
            >
              Progress by Track
            </Text>

            {stats.trackProgress.map((track, index) => (
              <TrackProgressBar key={index} track={track} />
            ))}
          </View>
        )}

        {/* Achievements Section - Enhanced Design */}
        {stats.achievements && stats.achievements.length > 0 && (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 20,
              padding: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
              elevation: 6,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1E293B",
                marginBottom: 20,
              }}
            >
              Recent Achievements
            </Text>

            {stats.achievements.slice(0, 5).map((achievement, index) => (
              <AchievementItem key={index} achievement={achievement} />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
