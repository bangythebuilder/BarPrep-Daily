import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  Bell,
  Calendar,
  Clock,
  Crown,
  Info,
  ChevronRight,
  Shield,
  Share2,
  RotateCcw,
  CheckSquare,
  Upload,
  ArrowLeft,
  PlusCircle,
  Edit3,
  BookOpen,
  HelpCircle,
} from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import WidgetSettings from "@/components/settings/WidgetSettings";
import ImportWizard from "@/components/import/ImportWizard";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [weekendDrillsEnabled, setWeekendDrillsEnabled] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [examDate, setExamDate] = useState(null);
  const [notificationTime, setNotificationTime] = useState("9:00 AM");
  const [selectedTracks, setSelectedTracks] = useState([
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Property",
    "Constitutional Law",
  ]);
  const [showImportWizard, setShowImportWizard] = useState(false);

  const tracks = [
    "Evidence",
    "Contracts",
    "Torts",
    "Criminal Law",
    "Property",
    "Constitutional Law",
    "MEE Mini",
  ];

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const premiumStatus = await AsyncStorage.getItem("isPremium");
      const examDateData = await AsyncStorage.getItem("examDate");
      const notificationTimeData =
        await AsyncStorage.getItem("notificationTime");
      const selectedTracksData = await AsyncStorage.getItem("selectedTracks");
      const notificationsData = await AsyncStorage.getItem(
        "notificationsEnabled",
      );
      const weekendDrillsData = await AsyncStorage.getItem(
        "weekendDrillsEnabled",
      );

      if (premiumStatus) setIsPremium(premiumStatus === "true");
      if (examDateData) setExamDate(new Date(examDateData));
      if (notificationTimeData) setNotificationTime(notificationTimeData);
      if (selectedTracksData) setSelectedTracks(JSON.parse(selectedTracksData));
      if (notificationsData)
        setNotificationsEnabled(notificationsData === "true");
      if (weekendDrillsData)
        setWeekendDrillsEnabled(weekendDrillsData === "true");
    } catch (error) {
      console.error("Error loading settings:", error);
    }
  };

  const saveSettings = async (key, value) => {
    try {
      await AsyncStorage.setItem(
        key,
        typeof value === "string" ? value : JSON.stringify(value),
      );
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  };

  const handleNotificationToggle = (value) => {
    setNotificationsEnabled(value);
    saveSettings("notificationsEnabled", value.toString());
  };

  const handleWeekendDrillsToggle = (value) => {
    if (!isPremium && value) {
      Alert.alert(
        "Premium Feature",
        "Weekend drills are available with Premium. Upgrade to unlock this feature.",
        [{ text: "OK" }],
      );
      return;
    }
    setWeekendDrillsEnabled(value);
    saveSettings("weekendDrillsEnabled", value.toString());
  };

  const handleTrackToggle = (track) => {
    if (track === "MEE Mini" && !isPremium) {
      Alert.alert(
        "Premium Feature",
        "MEE Mini is available with Premium. Upgrade to unlock this feature.",
        [{ text: "OK" }],
      );
      return;
    }

    const updatedTracks = selectedTracks.includes(track)
      ? selectedTracks.filter((t) => t !== track)
      : [...selectedTracks, track];

    setSelectedTracks(updatedTracks);
    saveSettings("selectedTracks", updatedTracks);
  };

  const handleSetExamDate = () => {
    // In a real app, this would open a date picker
    Alert.alert(
      "Set Exam Date",
      "This would open a date picker to set your bar exam date.",
      [{ text: "OK" }],
    );
  };

  const handleSetNotificationTime = () => {
    // In a real app, this would open a time picker
    Alert.alert(
      "Set Notification Time",
      "This would open a time picker to set your daily notification time.",
      [{ text: "OK" }],
    );
  };

  const showUpgradePrompt = () => {
    router.push("/premium");
  };

  const handleUpgradeToPremium = () => {
    router.push("/premium");
  };

  const handleRestorePurchases = () => {
    Alert.alert(
      "Restore Purchases",
      "This would restore any previous premium purchases.",
      [{ text: "OK" }],
    );
  };

  const handleShareApp = () => {
    Alert.alert(
      "Share BarPrep Daily",
      "This would open the share sheet to invite friends.",
      [{ text: "OK" }],
    );
  };

  const handleImportComplete = (importData) => {
    setShowImportWizard(false);

    Alert.alert(
      "Import Successful!",
      `Successfully imported ${importData.imported_count} flashcards. They're now part of your study plan!`,
      [
        {
          text: "View Today's Rule",
          onPress: () => router.push("/(tabs)/today"),
        },
        {
          text: "Continue",
          style: "cancel",
        },
      ],
    );
  };

  const handleCreateCustomRule = () => {
    router.push("/create-custom-rule");
  };

  const handleManageCustomContent = () => {
    router.push("/manage-custom-content");
  };

  const handleCreateCustomQuiz = () => {
    router.push("/create-custom-quiz");
  };

  const SettingSection = ({ title, children }) => (
    <View style={{ marginBottom: 28 }}>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "600",
          color: "#1E293B",
          marginBottom: 16,
          paddingHorizontal: 4,
        }}
      >
        {title}
      </Text>
      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 6,
        }}
      >
        {children}
      </View>
    </View>
  );

  const SettingRow = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    rightElement,
    isLast = false,
    iconColor = "#64748B",
    iconBgColor = "#F1F5F9",
  }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 20,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: "#F1F5F9",
      }}
    >
      <View
        style={{
          backgroundColor: iconBgColor,
          padding: 10,
          borderRadius: 12,
          marginRight: 16,
        }}
      >
        <Icon color={iconColor} size={20} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: "500", color: "#1E293B" }}>
          {title}
        </Text>
        {subtitle && (
          <Text style={{ fontSize: 14, color: "#64748B", marginTop: 4 }}>
            {subtitle}
          </Text>
        )}
      </View>

      {rightElement || <ChevronRight color="#CBD5E1" size={20} />}
    </TouchableOpacity>
  );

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
        {/* Back Button and Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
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
                fontSize: 32,
                fontWeight: "700",
                color: "#1E293B",
                marginBottom: 4,
              }}
            >
              Settings
            </Text>
            <Text style={{ fontSize: 16, color: "#64748B" }}>
              Customize your bar exam preparation
            </Text>
          </View>
        </View>

        {/* Premium Status */}
        {!isPremium && (
          <TouchableOpacity
            onPress={handleUpgradeToPremium}
            style={{
              backgroundColor: "#F59E0B",
              borderRadius: 20,
              padding: 24,
              marginBottom: 32,
              flexDirection: "row",
              alignItems: "center",
              shadowColor: "#F59E0B",
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.3,
              shadowRadius: 12,
              elevation: 8,
            }}
          >
            <View
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                padding: 10,
                borderRadius: 12,
                marginRight: 16,
              }}
            >
              <Crown color="#FFFFFF" size={24} />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 18, fontWeight: "600", color: "#FFFFFF" }}
              >
                Upgrade to Premium
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "rgba(255,255,255,0.8)",
                  marginTop: 4,
                }}
              >
                Unlock full archive, MEE Mini, and more
              </Text>
            </View>
            <ChevronRight color="#FFFFFF" size={20} />
          </TouchableOpacity>
        )}

        {/* Study Content */}
        <SettingSection title="Study Content">
          <SettingRow
            icon={Upload}
            title="Import Flashcards"
            subtitle="Add your existing study materials from Quizlet, Anki, and more"
            onPress={() => setShowImportWizard(true)}
            iconColor="#4F46E5"
            iconBgColor="#EEF2FF"
          />
          <SettingRow
            icon={CheckSquare}
            title="Select Tracks"
            subtitle={`${selectedTracks.length} tracks selected`}
            onPress={() => {}}
            rightElement={<ChevronRight color="#CBD5E1" size={20} />}
            iconColor="#10B981"
            iconBgColor="#DCFCE7"
            isLast
          />
        </SettingSection>

        {/* Custom Content */}
        <SettingSection title="Custom Content">
          <SettingRow
            icon={PlusCircle}
            title="Create Custom Rule"
            subtitle="Write your own legal rules and questions"
            onPress={handleCreateCustomRule}
            iconColor="#10B981"
            iconBgColor="#DCFCE7"
          />
          <SettingRow
            icon={Edit3}
            title="Manage My Content"
            subtitle="Edit and organize your custom rules"
            onPress={handleManageCustomContent}
            iconColor="#8B5CF6"
            iconBgColor="#F3E8FF"
          />
          <SettingRow
            icon={HelpCircle}
            title="Create Custom Quiz"
            subtitle="Generate practice tests from your content"
            onPress={handleCreateCustomQuiz}
            iconColor="#F59E0B"
            iconBgColor="#FEF3C7"
            isLast
          />
        </SettingSection>

        {/* Study Settings */}
        <SettingSection title="Study Settings">
          <SettingRow
            icon={Calendar}
            title="Exam Date"
            subtitle={examDate ? examDate.toLocaleDateString() : "Not set"}
            onPress={handleSetExamDate}
            iconColor="#6366F1"
            iconBgColor="#EEF2FF"
            isLast
          />
        </SettingSection>

        {/* Track Selection */}
        <SettingSection title="Study Tracks">
          {tracks.map((track, index) => {
            const isSelected = selectedTracks.includes(track);
            const isPremiumTrack = track === "MEE Mini";
            const isLocked = isPremiumTrack && !isPremium;

            return (
              <TouchableOpacity
                key={track}
                onPress={() => handleTrackToggle(track)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 20,
                  borderBottomWidth: index === tracks.length - 1 ? 0 : 1,
                  borderBottomColor: "#F1F5F9",
                  opacity: isLocked ? 0.6 : 1,
                }}
              >
                <Text
                  style={{
                    flex: 1,
                    fontSize: 16,
                    fontWeight: "500",
                    color: isLocked ? "#9CA3AF" : "#1E293B",
                  }}
                >
                  {track}
                  {isPremiumTrack && (
                    <Text style={{ color: "#F59E0B", fontSize: 14 }}>
                      {" "}
                      (Premium)
                    </Text>
                  )}
                </Text>

                <Switch
                  value={isSelected}
                  onValueChange={() => handleTrackToggle(track)}
                  disabled={isLocked}
                  trackColor={{ false: "#E2E8F0", true: "#3B82F6" }}
                  thumbColor="#FFFFFF"
                />
              </TouchableOpacity>
            );
          })}
        </SettingSection>

        {/* Notifications */}
        <SettingSection title="Notifications">
          <SettingRow
            icon={Bell}
            title="Daily Notifications"
            subtitle="Get reminded to study each day"
            onPress={() => {}}
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={handleNotificationToggle}
                trackColor={{ false: "#E2E8F0", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            }
            iconColor="#F59E0B"
            iconBgColor="#FEF3C7"
          />
          <SettingRow
            icon={Clock}
            title="Notification Time"
            subtitle={notificationTime}
            onPress={handleSetNotificationTime}
            iconColor="#6366F1"
            iconBgColor="#EEF2FF"
          />
          <SettingRow
            icon={Calendar}
            title="Weekend Drills"
            subtitle={
              isPremium ? "10-question practice sessions" : "Premium feature"
            }
            onPress={() => {}}
            rightElement={
              <Switch
                value={weekendDrillsEnabled}
                onValueChange={handleWeekendDrillsToggle}
                trackColor={{ false: "#E2E8F0", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            }
            iconColor="#8B5CF6"
            iconBgColor="#F3E8FF"
            isLast
          />
        </SettingSection>

        {/* Widget Settings - Use the comprehensive component */}
        <WidgetSettings />

        {/* Account */}
        <SettingSection title="Account">
          <SettingRow
            icon={Crown}
            title="Premium Status"
            subtitle={isPremium ? "Premium Active" : "Free Account"}
            onPress={isPremium ? () => {} : handleUpgradeToPremium}
            iconColor={isPremium ? "#F59E0B" : "#64748B"}
            iconBgColor={isPremium ? "#FEF3C7" : "#F1F5F9"}
          />
          <SettingRow
            icon={RotateCcw}
            title="Restore Purchases"
            subtitle="Restore previous premium purchases"
            onPress={handleRestorePurchases}
            iconColor="#10B981"
            iconBgColor="#DCFCE7"
            isLast
          />
        </SettingSection>

        {/* Share & Support */}
        <SettingSection title="Share & Support">
          <SettingRow
            icon={Share2}
            title="Share App"
            subtitle="Invite friends and get 7 days free"
            onPress={handleShareApp}
            iconColor="#06B6D4"
            iconBgColor="#CFFAFE"
          />
          <SettingRow
            icon={Info}
            title="About"
            subtitle="Version 1.0.0"
            onPress={() => {}}
            iconColor="#64748B"
            iconBgColor="#F1F5F9"
          />
          <SettingRow
            icon={Shield}
            title="Legal"
            subtitle="Terms, Privacy, and Disclaimers"
            onPress={() => {}}
            iconColor="#64748B"
            iconBgColor="#F1F5F9"
            isLast
          />
        </SettingSection>

        {/* Legal Disclaimer */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            padding: 20,
            marginTop: 16,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 6,
            borderLeftWidth: 4,
            borderLeftColor: "#F59E0B",
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: "#64748B",
              textAlign: "center",
              lineHeight: 18,
            }}
          >
            BarPrep Daily is for educational purposes only and does not
            constitute legal advice. Always consult official bar exam materials
            and qualified instructors.
          </Text>
        </View>
      </ScrollView>

      {/* Import Wizard Modal */}
      <ImportWizard
        visible={showImportWizard}
        onClose={() => setShowImportWizard(false)}
        onComplete={handleImportComplete}
      />
    </View>
  );
}
