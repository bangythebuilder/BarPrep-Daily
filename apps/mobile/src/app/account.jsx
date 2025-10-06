import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import {
  ArrowLeft,
  User,
  Mail,
  GraduationCap,
  Calendar,
  MapPin,
  Target,
  Crown,
  Edit3,
  Save,
  X,
  Trophy,
  Flame,
  BookOpen,
  Clock,
  CheckCircle,
} from "lucide-react-native";
import LexMascot from "@/components/LexMascot";
import AchievementBadge from "@/components/AchievementBadge";

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const [userSettings, setUserSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [stats, setStats] = useState(null);
  const [showLexModal, setShowLexModal] = useState(false);

  // Load user data on mount
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const response = await fetch("/api/user/settings");
      if (response.ok) {
        const data = await response.json();
        setUserSettings(data);
        setEditData({
          email: data.email || "",
          lawSchool: data.law_school || "",
          graduationYear: data.graduation_year || "",
          jurisdiction: data.jurisdiction || "",
          careerPath: data.career_path || "",
        });

        // Load user stats/achievements
        setStats({
          currentStreak: data.current_streak || 0,
          longestStreak: data.longest_streak || 0,
          totalRulesStudied: data.total_rules_studied || 0,
          correctAnswers: data.correct_answers || 0,
          accuracyRate: data.total_rules_studied
            ? Math.round(
                (data.correct_answers / data.total_rules_studied) * 100,
              )
            : 0,
        });
      }
    } catch (error) {
      console.error("Error loading user data:", error);
      Alert.alert("Error", "Failed to load account information");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const response = await fetch("/api/user/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: editData.email,
          lawSchool: editData.lawSchool,
          graduationYear: editData.graduationYear,
          jurisdiction: editData.jurisdiction,
          careerPath: editData.careerPath,
        }),
      });

      if (response.ok) {
        await loadUserData();
        setEditMode(false);
        Alert.alert("Success", "Profile updated successfully!");
      } else {
        throw new Error("Failed to update profile");
      }
    } catch (error) {
      console.error("Error saving user data:", error);
      Alert.alert("Error", "Failed to update profile");
    }
  };

  const handleCancel = () => {
    setEditData({
      email: userSettings?.email || "",
      lawSchool: userSettings?.law_school || "",
      graduationYear: userSettings?.graduation_year || "",
      jurisdiction: userSettings?.jurisdiction || "",
      careerPath: userSettings?.career_path || "",
    });
    setEditMode(false);
  };

  const getLexLevel = () => {
    if (!stats) return "student";
    if (stats.currentStreak >= 200) return "chief_justice";
    if (stats.currentStreak >= 100) return "judge";
    if (stats.currentStreak >= 50) return "partner";
    if (stats.currentStreak >= 20) return "associate";
    return "student";
  };

  const getLexMood = () => {
    if (!stats) return "happy";
    if (stats.currentStreak >= 7) return "excited";
    if (stats.currentStreak === 0) return "sad";
    return "happy";
  };

  const getLexIntroduction = () => {
    const level = getLexLevel();
    const streak = stats?.currentStreak || 0;

    const greetings = [
      "🦅 Hey there, future legal eagle!",
      "⚖️ Greetings, aspiring lawyer!",
      "📚 Hello, study champion!",
      "🎯 Hi there, bar exam warrior!",
    ];

    const randomGreeting =
      greetings[Math.floor(Math.random() * greetings.length)];

    let introduction = `${randomGreeting}\n\nI'm Lex, your personal legal mascot and study buddy! 🦅✨\n\n`;

    if (level === "student") {
      introduction += `I see you're just getting started on this amazing journey! Every legal giant started exactly where you are now. 📖\n\n`;
    } else {
      introduction += `Wow! You've already reached ${level.replace("_", " ")} level! Look how much you've grown! 🌟\n\n`;
    }

    introduction += `Here's the exciting part: the more you study with me, the smarter and more successful I become! 🧠💪\n\n`;

    if (streak === 0) {
      introduction += `Ready to start your winning streak? Even one day of studying will help me level up! 🔥`;
    } else if (streak < 7) {
      introduction += `You're on a ${streak}-day streak! Keep going and watch me transform into an even more powerful study companion! 🚀`;
    } else if (streak < 30) {
      introduction += `Your ${streak}-day streak is incredible! I'm getting smarter every day thanks to your dedication! 🎯`;
    } else {
      introduction += `${streak} days?! You're absolutely crushing it! At this rate, I'll become the wisest legal eagle in the digital realm! 👑⚡`;
    }

    introduction += `\n\nTogether, we'll conquer that bar exam! 💯🏆`;

    return introduction;
  };

  const handleLexPress = () => {
    setShowLexModal(true);
  };

  const userAchievements = {
    perfect_week: stats?.currentStreak >= 7,
    subject_master: stats?.currentStreak >= 15,
    quiz_champion: stats?.currentStreak >= 10,
    study_streak: stats?.currentStreak >= 30,
    bookworm: stats?.currentStreak >= 50,
    scholar: stats?.currentStreak >= 100,
  };

  const getPremiumStatus = () => {
    return userSettings?.is_premium ? "Premium" : "Free";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not set";
    return new Date(dateString).toLocaleDateString();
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
            Loading account...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FAFBFC" }}>
      <StatusBar style="dark" />

      {/* Lex Introduction Modal */}
      <Modal
        visible={showLexModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLexModal(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            justifyContent: "center",
            alignItems: "center",
            padding: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 24,
              padding: 24,
              maxWidth: "100%",
              width: "100%",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.15,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <View style={{ alignItems: "center", marginBottom: 20 }}>
              <LexMascot
                level={getLexLevel()}
                mood="excited"
                size={80}
                showTitle={false}
                showBackground={false}
              />
            </View>

            <Text
              style={{
                fontSize: 16,
                lineHeight: 24,
                color: "#1F2937",
                textAlign: "center",
                marginBottom: 24,
              }}
            >
              {getLexIntroduction()}
            </Text>

            <TouchableOpacity
              onPress={() => setShowLexModal(false)}
              style={{
                backgroundColor: "#3B82F6",
                paddingVertical: 12,
                paddingHorizontal: 24,
                borderRadius: 16,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: "600",
                }}
              >
                Let's Study Together! 🚀
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
            paddingHorizontal: 4,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              backgroundColor: "#F1F5F9",
              padding: 10,
              borderRadius: 12,
            }}
          >
            <ArrowLeft color="#64748B" size={20} />
          </TouchableOpacity>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#1E293B",
            }}
          >
            My Account
          </Text>

          <TouchableOpacity
            onPress={editMode ? handleSave : () => setEditMode(true)}
            style={{
              backgroundColor: editMode ? "#10B981" : "#F1F5F9",
              padding: 10,
              borderRadius: 12,
            }}
          >
            {editMode ? (
              <Save color="#FFFFFF" size={20} />
            ) : (
              <Edit3 color="#64748B" size={20} />
            )}
          </TouchableOpacity>
        </View>

        {editMode && (
          <TouchableOpacity
            onPress={handleCancel}
            style={{
              backgroundColor: "#FEE2E2",
              padding: 12,
              borderRadius: 12,
              marginBottom: 20,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X color="#DC2626" size={18} style={{ marginRight: 8 }} />
            <Text style={{ color: "#DC2626", fontWeight: "600" }}>
              Cancel Changes
            </Text>
          </TouchableOpacity>
        )}

        {/* Profile Header with Lex */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 24,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 6,
            alignItems: "center",
          }}
        >
          <LexMascot
            level={getLexLevel()}
            mood={getLexMood()}
            size={80}
            showTitle={false}
            showBackground={false}
            onPress={handleLexPress}
          />

          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#1E293B",
              marginTop: 16,
              marginBottom: 8,
            }}
          >
            {userSettings?.email?.split("@")[0] || "Law Student"}
          </Text>

          <View
            style={{
              backgroundColor: userSettings?.is_premium ? "#FEF3C7" : "#F1F5F9",
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 20,
              marginBottom: 16,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Crown
                color={userSettings?.is_premium ? "#F59E0B" : "#64748B"}
                size={16}
                style={{ marginRight: 6 }}
              />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: userSettings?.is_premium ? "#92400E" : "#64748B",
                }}
              >
                {getPremiumStatus()}
              </Text>
            </View>
          </View>

          {/* Quick Stats */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              width: "100%",
            }}
          >
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: "#1E293B",
                }}
              >
                {stats?.currentStreak || 0}
              </Text>
              <Text style={{ fontSize: 12, color: "#64748B" }}>
                Current Streak
              </Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: "#1E293B",
                }}
              >
                {stats?.totalRulesStudied || 0}
              </Text>
              <Text style={{ fontSize: 12, color: "#64748B" }}>
                Rules Studied
              </Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: "#1E293B",
                }}
              >
                {stats?.accuracyRate || 0}%
              </Text>
              <Text style={{ fontSize: 12, color: "#64748B" }}>Accuracy</Text>
            </View>
          </View>
        </View>

        {/* Achievements Section */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 20,
            marginBottom: 20,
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
              marginBottom: 16,
            }}
          >
            <View
              style={{
                backgroundColor: "#FEF3C7",
                padding: 8,
                borderRadius: 12,
                marginRight: 12,
              }}
            >
              <Trophy color="#F59E0B" size={18} />
            </View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1E293B",
              }}
            >
              Achievements
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            <AchievementBadge
              type="perfect_week"
              unlocked={userAchievements.perfect_week}
              size="medium"
            />
            <AchievementBadge
              type="subject_master"
              unlocked={userAchievements.subject_master}
              size="medium"
            />
            <AchievementBadge
              type="quiz_champion"
              unlocked={userAchievements.quiz_champion}
              size="medium"
            />
            <AchievementBadge
              type="study_streak"
              unlocked={userAchievements.study_streak}
              size="medium"
            />
            <AchievementBadge
              type="bookworm"
              unlocked={userAchievements.bookworm}
              size="medium"
            />
            <AchievementBadge
              type="scholar"
              unlocked={userAchievements.scholar}
              size="medium"
            />
          </View>
        </View>

        {/* Detailed Stats */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 20,
            marginBottom: 20,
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
              marginBottom: 16,
            }}
          >
            <View
              style={{
                backgroundColor: "#DBEAFE",
                padding: 8,
                borderRadius: 12,
                marginRight: 12,
              }}
            >
              <Target color="#3B82F6" size={18} />
            </View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1E293B",
              }}
            >
              Study Statistics
            </Text>
          </View>

          <View style={{ gap: 12 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 12,
                backgroundColor: "#F8FAFC",
                borderRadius: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Flame color="#F59E0B" size={16} style={{ marginRight: 8 }} />
                <Text style={{ fontSize: 14, color: "#475569" }}>
                  Longest Streak
                </Text>
              </View>
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}
              >
                {stats?.longestStreak || 0} days
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 12,
                backgroundColor: "#F8FAFC",
                borderRadius: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <CheckCircle
                  color="#10B981"
                  size={16}
                  style={{ marginRight: 8 }}
                />
                <Text style={{ fontSize: 14, color: "#475569" }}>
                  Correct Answers
                </Text>
              </View>
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}
              >
                {stats?.correctAnswers || 0}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 12,
                backgroundColor: "#F8FAFC",
                borderRadius: 12,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Clock color="#8B5CF6" size={16} style={{ marginRight: 8 }} />
                <Text style={{ fontSize: 14, color: "#475569" }}>
                  Exam Date
                </Text>
              </View>
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: "#1E293B" }}
              >
                {formatDate(userSettings?.exam_date)}
              </Text>
            </View>
          </View>
        </View>

        {/* Profile Information */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 20,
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
              marginBottom: 16,
            }}
          >
            <View
              style={{
                backgroundColor: "#EDE9FE",
                padding: 8,
                borderRadius: 12,
                marginRight: 12,
              }}
            >
              <User color="#8B5CF6" size={18} />
            </View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1E293B",
              }}
            >
              Profile Information
            </Text>
          </View>

          <View style={{ gap: 16 }}>
            {/* Email */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <Mail color="#64748B" size={16} style={{ marginRight: 8 }} />
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}
                >
                  Email
                </Text>
              </View>
              {editMode ? (
                <TextInput
                  value={editData.email}
                  onChangeText={(text) =>
                    setEditData({ ...editData, email: text })
                  }
                  placeholder="Enter your email"
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderWidth: 2,
                    borderColor: "#E2E8F0",
                    borderRadius: 12,
                    padding: 12,
                    fontSize: 14,
                    color: "#1F2937",
                  }}
                />
              ) : (
                <Text
                  style={{ fontSize: 14, color: "#64748B", marginLeft: 24 }}
                >
                  {userSettings?.email || "Not provided"}
                </Text>
              )}
            </View>

            {/* Law School */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <GraduationCap
                  color="#64748B"
                  size={16}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}
                >
                  Law School
                </Text>
              </View>
              {editMode ? (
                <TextInput
                  value={editData.lawSchool}
                  onChangeText={(text) =>
                    setEditData({ ...editData, lawSchool: text })
                  }
                  placeholder="Enter your law school"
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderWidth: 2,
                    borderColor: "#E2E8F0",
                    borderRadius: 12,
                    padding: 12,
                    fontSize: 14,
                    color: "#1F2937",
                  }}
                />
              ) : (
                <Text
                  style={{ fontSize: 14, color: "#64748B", marginLeft: 24 }}
                >
                  {userSettings?.law_school || "Not provided"}
                </Text>
              )}
            </View>

            {/* Graduation Year */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <Calendar
                  color="#64748B"
                  size={16}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}
                >
                  Graduation Year
                </Text>
              </View>
              {editMode ? (
                <TextInput
                  value={editData.graduationYear}
                  onChangeText={(text) =>
                    setEditData({ ...editData, graduationYear: text })
                  }
                  placeholder="Enter graduation year"
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderWidth: 2,
                    borderColor: "#E2E8F0",
                    borderRadius: 12,
                    padding: 12,
                    fontSize: 14,
                    color: "#1F2937",
                  }}
                />
              ) : (
                <Text
                  style={{ fontSize: 14, color: "#64748B", marginLeft: 24 }}
                >
                  {userSettings?.graduation_year || "Not provided"}
                </Text>
              )}
            </View>

            {/* Jurisdiction */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <MapPin color="#64748B" size={16} style={{ marginRight: 8 }} />
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}
                >
                  Jurisdiction
                </Text>
              </View>
              {editMode ? (
                <TextInput
                  value={editData.jurisdiction}
                  onChangeText={(text) =>
                    setEditData({ ...editData, jurisdiction: text })
                  }
                  placeholder="Enter your jurisdiction"
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderWidth: 2,
                    borderColor: "#E2E8F0",
                    borderRadius: 12,
                    padding: 12,
                    fontSize: 14,
                    color: "#1F2937",
                  }}
                />
              ) : (
                <Text
                  style={{ fontSize: 14, color: "#64748B", marginLeft: 24 }}
                >
                  {userSettings?.jurisdiction || "Not provided"}
                </Text>
              )}
            </View>

            {/* Career Path */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <Target color="#64748B" size={16} style={{ marginRight: 8 }} />
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#374151" }}
                >
                  Career Path
                </Text>
              </View>
              {editMode ? (
                <TextInput
                  value={editData.careerPath}
                  onChangeText={(text) =>
                    setEditData({ ...editData, careerPath: text })
                  }
                  placeholder="Enter your career path"
                  style={{
                    backgroundColor: "#F8FAFC",
                    borderWidth: 2,
                    borderColor: "#E2E8F0",
                    borderRadius: 12,
                    padding: 12,
                    fontSize: 14,
                    color: "#1F2937",
                  }}
                />
              ) : (
                <Text
                  style={{ fontSize: 14, color: "#64748B", marginLeft: 24 }}
                >
                  {userSettings?.career_path || "Not provided"}
                </Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
