import { useState } from "react";
import { useRouter } from "expo-router";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { steps } from "./constants";

export function useOnboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  // Trial manager for showing trial page after onboarding

  // User info
  const [email, setEmail] = useState("");
  const [emailValidation, setEmailValidation] = useState(null);
  const [validatingEmail, setValidatingEmail] = useState(false);
  const [lawSchool, setLawSchool] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [careerPath, setCareerPath] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [studyGoal, setStudyGoal] = useState("");

  // Study preferences
  const [selectedTracks, setSelectedTracks] = useState([
    "Evidence",
    "Contracts",
    "Torts",
  ]);
  const [examDate, setExamDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notificationTime, setNotificationTime] = useState("9:00 AM");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const validateEmailDebounced = async (emailAddress) => {
    if (!emailAddress || emailAddress.length < 3) {
      setEmailValidation(null);
      return;
    }

    setValidatingEmail(true);
    try {
      const response = await fetch("/api/validate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailAddress, type: "registration" }),
      });

      if (!response.ok) {
        throw new Error("Validation failed");
      }

      const result = await response.json();
      setEmailValidation(result.data);
    } catch (error) {
      console.error("Email validation error:", error);
      setEmailValidation({ valid: false, reason: "Could not validate email" });
    } finally {
      setValidatingEmail(false);
    }
  };

  const handleEmailChange = (text) => {
    setEmail(text);
    // Debounce email validation
    setTimeout(() => validateEmailDebounced(text), 500);
  };

  const handleTrackToggle = (track) => {
    if (selectedTracks.includes(track)) {
      if (selectedTracks.length > 1) {
        setSelectedTracks(selectedTracks.filter((t) => t !== track));
      }
    } else {
      setSelectedTracks([...selectedTracks, track]);
    }
  };

  const completeOnboarding = async () => {
    try {
      console.log("🎉 Completing onboarding...");
      await AsyncStorage.setItem("onboardingCompleted", "true");
      await AsyncStorage.setItem("onboardingComplete", "true"); // For trial trigger
      await AsyncStorage.setItem("email", email);
      await AsyncStorage.setItem("lawSchool", lawSchool);
      await AsyncStorage.setItem("graduationYear", graduationYear);
      await AsyncStorage.setItem("careerPath", careerPath);
      await AsyncStorage.setItem("jurisdiction", jurisdiction);
      await AsyncStorage.setItem("studyGoal", studyGoal);
      await AsyncStorage.setItem(
        "selectedTracks",
        JSON.stringify(selectedTracks),
      );
      await AsyncStorage.setItem("notificationTime", notificationTime);
      await AsyncStorage.setItem(
        "notificationsEnabled",
        notificationsEnabled.toString(),
      );

      if (examDate) {
        await AsyncStorage.setItem("examDate", examDate.toISOString());
      }

      if (notificationsEnabled) {
        Alert.alert(
          "Notifications Enabled",
          "You'll receive daily reminders at " + notificationTime,
          [{ text: "Great!" }],
        );
      }

      // Navigate to today tab
      router.replace("/(tabs)/today");
    } catch (error) {
      console.error("Error completing onboarding:", error);
    }
  };

  const handleNext = async () => {
    console.log("➡️ HandleNext called, currentStep:", currentStep, "totalSteps:", steps.length);
    if (currentStep < steps.length - 1) {
      console.log("📝 Moving to next step:", currentStep + 1);
      setCurrentStep(currentStep + 1);
    } else {
      console.log("🏁 Last step reached, completing onboarding");
      await completeOnboarding();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSetExamDate = () => {
    setShowDatePicker(true);
  };

  const handleDateSelect = (day) => {
    const selectedDate = new Date(day.dateString);
    setExamDate(selectedDate);
    setShowDatePicker(false);
  };

  const canProceed = () => {
    const result = (() => {
      switch (currentStep) {
        case 1: // Email step
          return email.trim().length > 0 && emailValidation?.valid === true;
        case 2: // Law school step
          return lawSchool.trim().length > 0 && graduationYear.length > 0;
        case 3: // Career path step
          return careerPath.length > 0;
        case 4: // Jurisdiction step
          return jurisdiction.length > 0;
        case 5: // Study goal step
          return studyGoal.length > 0;
        case 6: // Tracks step
          return selectedTracks.length > 0;
        default:
          return true;
      }
    })();
    
    console.log("✅ Can proceed check - step:", currentStep, "canProceed:", result);
    return result;
  };

  return {
    currentStep,
    steps,

    // state
    email,
    emailValidation,
    validatingEmail,
    lawSchool,
    graduationYear,
    careerPath,
    jurisdiction,
    studyGoal,
    selectedTracks,
    examDate,
    showDatePicker,
    notificationTime,
    notificationsEnabled,

    // setters and handlers
    setEmail,
    handleEmailChange,
    setLawSchool,
    setGraduationYear,
    setCareerPath,
    setJurisdiction,
    setStudyGoal,
    handleTrackToggle,
    setExamDate,
    handleSetExamDate,
    handleDateSelect,
    setShowDatePicker,
    setNotificationTime,
    setNotificationsEnabled,

    // navigation
    handleNext,
    handleBack,
    canProceed,
  };
}
