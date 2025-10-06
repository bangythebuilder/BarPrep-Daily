import React from "react";
import { View, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useOnboarding } from "../utils/onboarding/useOnboarding";

import WelcomeStep from "../components/onboarding/WelcomeStep";
import EmailStep from "../components/onboarding/EmailStep";
import LawSchoolStep from "../components/onboarding/LawSchoolStep";
import CareerPathStep from "../components/onboarding/CareerPathStep";
import JurisdictionStep from "../components/onboarding/JurisdictionStep";
import StudyGoalStep from "../components/onboarding/StudyGoalStep";
import TracksStep from "../components/onboarding/TracksStep";
import ExamDateStep from "../components/onboarding/ExamDateStep";
import NotificationsStep from "../components/onboarding/NotificationsStep";
import CompleteStep from "../components/onboarding/CompleteStep";
import OnboardingHeader from "../components/onboarding/OnboardingHeader";
import OnboardingNavigation from "../components/onboarding/OnboardingNavigation";
import ProgressBar from "../components/onboarding/ProgressBar";

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const onboarding = useOnboarding();
  const { currentStep, steps } = onboarding;

  const renderStepContent = () => {
    switch (steps[currentStep].content) {
      case "welcome":
        return <WelcomeStep />;
      case "email":
        return (
          <EmailStep
            email={onboarding.email}
            handleEmailChange={onboarding.handleEmailChange}
            emailValidation={onboarding.emailValidation}
            validatingEmail={onboarding.validatingEmail}
          />
        );
      case "lawSchool":
        return (
          <LawSchoolStep
            lawSchool={onboarding.lawSchool}
            setLawSchool={onboarding.setLawSchool}
            graduationYear={onboarding.graduationYear}
            setGraduationYear={onboarding.setGraduationYear}
          />
        );
      case "careerPath":
        return (
          <CareerPathStep
            careerPath={onboarding.careerPath}
            setCareerPath={onboarding.setCareerPath}
          />
        );
      case "jurisdiction":
        return (
          <JurisdictionStep
            jurisdiction={onboarding.jurisdiction}
            setJurisdiction={onboarding.setJurisdiction}
          />
        );
      case "studyGoal":
        return (
          <StudyGoalStep
            studyGoal={onboarding.studyGoal}
            setStudyGoal={onboarding.setStudyGoal}
          />
        );
      case "tracks":
        return (
          <TracksStep
            selectedTracks={onboarding.selectedTracks}
            handleTrackToggle={onboarding.handleTrackToggle}
          />
        );
      case "examDate":
        return (
          <ExamDateStep
            examDate={onboarding.examDate}
            handleSetExamDate={onboarding.handleSetExamDate}
            setExamDate={onboarding.setExamDate}
            showDatePicker={onboarding.showDatePicker}
            setShowDatePicker={onboarding.setShowDatePicker}
            handleDateSelect={onboarding.handleDateSelect}
          />
        );
      case "notifications":
        return (
          <NotificationsStep
            notificationsEnabled={onboarding.notificationsEnabled}
            setNotificationsEnabled={onboarding.setNotificationsEnabled}
            notificationTime={onboarding.notificationTime}
            setNotificationTime={onboarding.setNotificationTime}
          />
        );
      case "complete":
        return (
          <CompleteStep
            selectedTracks={onboarding.selectedTracks}
            careerPath={onboarding.careerPath}
            notificationTime={onboarding.notificationTime}
            jurisdiction={onboarding.jurisdiction}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <StatusBar style="dark" />
      <View style={{ flex: 1, paddingTop: insets.top + 20 }}>
        <ProgressBar currentStep={currentStep} steps={steps} />
        <OnboardingHeader step={steps[currentStep]} />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {renderStepContent()}
        </ScrollView>

        <OnboardingNavigation
          currentStep={currentStep}
          steps={steps}
          handleBack={onboarding.handleBack}
          handleNext={onboarding.handleNext}
          canProceed={onboarding.canProceed}
        />
      </View>
    </View>
  );
}
