import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { CheckCircle, AlertCircle } from "lucide-react-native";
import { useAuth } from "../../utils/auth/useAuth";
import useUser from "@/utils/auth/useUser";
import { useRouter } from "expo-router";

export default function EmailStep({
  email,
  handleEmailChange,
  emailValidation,
  validatingEmail,
  onAuthSuccess,
}) {
  const router = useRouter();
  const { user } = useUser();
  const { signIn, signUp, isReady, isAuthenticated } = useAuth();

  // New signup fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState(""); // YYYY-MM-DD
  const [gender, setGender] = useState(""); // "male" | "female" | "other"
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // keep pending profile to save after auth completes
  const pendingProfileRef = useRef(null);

  useEffect(() => {
    const saveProfileAndGo = async () => {
      if (!(isReady && isAuthenticated && user?.id)) return;

      // Save profile info only if we have a pending one from this screen
      const pending = pendingProfileRef.current;
      if (pending) {
        try {
          const response = await fetch("/api/user/settings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: user.id,
              email: pending.email || undefined,
              name: pending.name || undefined,
              dateOfBirth: pending.dateOfBirth || undefined,
              gender: pending.gender || undefined,
            }),
          });
          if (!response.ok) {
            console.error(
              `When fetching /api/user/settings, the response was [${response.status}] ${response.statusText}`,
            );
          }
        } catch (err) {
          console.error("Failed to save user profile from onboarding:", err);
        } finally {
          pendingProfileRef.current = null;
        }
      }

      // optional callback for parent
      try {
        onAuthSuccess && onAuthSuccess();
      } catch {}

      // Go straight to Today
      router.replace("/(tabs)/today");
    };

    saveProfileAndGo();
  }, [isReady, isAuthenticated, user?.id, onAuthSuccess, router]);

  const handleSignUp = async () => {
    if (!firstName || !lastName || !email || !password) {
      Alert.alert("Missing info", "Please fill in all required fields.");
      return;
    }
    // very light DOB format hint (optional)
    if (dob && !/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
      Alert.alert("Invalid date", "Please use YYYY-MM-DD format for DOB.");
      return;
    }

    setSubmitting(true);
    // Stash the profile to save post-auth
    pendingProfileRef.current = {
      name: `${firstName} ${lastName}`.trim(),
      dateOfBirth: dob || null,
      gender: gender || null,
      email,
    };

    try {
      // For Expo, auth flows are handled via the modal/webview
      // We must use the hook and not navigate directly
      await Promise.resolve(signUp());
    } catch (err) {
      console.error("Sign up failed:", err);
      Alert.alert("Sign up failed", "Please try again.");
      setSubmitting(false);
    }
  };

  const handleSignIn = async () => {
    setSubmitting(true);
    try {
      await Promise.resolve(signIn());
    } catch (err) {
      console.error("Sign in failed:", err);
      Alert.alert("Sign in failed", "Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <View style={{ paddingHorizontal: 20 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        Create your account
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#6B7280",
          textAlign: "center",
          lineHeight: 22,
          marginBottom: 24,
        }}
      >
        Enter your details to start your practice. You can also sign in if you
        already have an account.
      </Text>

      {/* Name Row */}
      <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 6,
            }}
          >
            First name
          </Text>
          <TextInput
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First name"
            autoCapitalize="words"
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 2,
              borderColor: "#E5E7EB",
              borderRadius: 12,
              padding: 12,
              fontSize: 16,
              color: "#1F2937",
            }}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 6,
            }}
          >
            Last name
          </Text>
          <TextInput
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last name"
            autoCapitalize="words"
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 2,
              borderColor: "#E5E7EB",
              borderRadius: 12,
              padding: 12,
              fontSize: 16,
              color: "#1F2937",
            }}
          />
        </View>
      </View>

      {/* DOB & Gender */}
      <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 6,
            }}
          >
            DOB
          </Text>
          <TextInput
            value={dob}
            onChangeText={setDob}
            placeholder="YYYY-MM-DD"
            autoCapitalize="none"
            keyboardType="numbers-and-punctuation"
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 2,
              borderColor: "#E5E7EB",
              borderRadius: 12,
              padding: 12,
              fontSize: 16,
              color: "#1F2937",
            }}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 6,
            }}
          >
            Gender
          </Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
              { label: "Other", value: "other" },
            ].map((g) => (
              <TouchableOpacity
                key={g.value}
                onPress={() => setGender(g.value)}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 12,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor: gender === g.value ? "#3B82F6" : "#E5E7EB",
                  backgroundColor: gender === g.value ? "#EFF6FF" : "#FFFFFF",
                }}
              >
                <Text style={{ color: "#1F2937", fontSize: 14 }}>
                  {g.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Email */}
      <View style={{ marginBottom: 12 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#1F2937",
            marginBottom: 6,
          }}
        >
          Email
        </Text>
        <View style={{ position: "relative" }}>
          <TextInput
            value={email}
            onChangeText={handleEmailChange}
            placeholder="your.email@lawschool.edu"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 2,
              borderColor:
                emailValidation?.valid === true
                  ? "#10B981"
                  : emailValidation?.valid === false
                    ? "#EF4444"
                    : "#E5E7EB",
              borderRadius: 12,
              padding: 12,
              fontSize: 16,
              color: "#1F2937",
              paddingRight: 44,
            }}
          />
          <View style={{ position: "absolute", right: 12, top: 12 }}>
            {validatingEmail ? (
              <View
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: "#E5E7EB",
                  borderRadius: 10,
                }}
              />
            ) : emailValidation?.valid === true ? (
              <CheckCircle color="#10B981" size={20} />
            ) : emailValidation?.valid === false ? (
              <AlertCircle color="#EF4444" size={20} />
            ) : null}
          </View>
        </View>
        {emailValidation && (
          <View
            style={{
              marginTop: 6,
              padding: 10,
              borderRadius: 8,
              backgroundColor: emailValidation.valid ? "#F0FDF4" : "#FEF2F2",
            }}
          >
            <Text
              style={{
                fontSize: 13,
                color: emailValidation.valid ? "#059669" : "#DC2626",
                lineHeight: 18,
              }}
            >
              {emailValidation.reason}
            </Text>
            {emailValidation.warning && (
              <Text style={{ fontSize: 12, color: "#D97706", marginTop: 4 }}>
                {emailValidation.warning}
              </Text>
            )}
          </View>
        )}
      </View>

      {/* Password */}
      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#1F2937",
            marginBottom: 6,
          }}
        >
          Password
        </Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Create a password"
          secureTextEntry
          autoCapitalize="none"
          style={{
            backgroundColor: "#FFFFFF",
            borderWidth: 2,
            borderColor: "#E5E7EB",
            borderRadius: 12,
            padding: 12,
            fontSize: 16,
            color: "#1F2937",
          }}
        />
      </View>

      {/* Actions */}
      <TouchableOpacity
        onPress={handleSignUp}
        disabled={submitting}
        style={{
          backgroundColor: "#3B82F6",
          paddingVertical: 14,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 12,
          opacity: submitting ? 0.7 : 1,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "700" }}>
          {submitting ? "Starting sign up..." : "Create account"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleSignIn}
        disabled={submitting}
        style={{
          paddingVertical: 14,
          borderRadius: 12,
          alignItems: "center",
          borderWidth: 2,
          borderColor: "#E5E7EB",
        }}
      >
        <Text style={{ color: "#1F2937", fontSize: 16, fontWeight: "600" }}>
          I already have an account — Sign in
        </Text>
      </TouchableOpacity>

      <View
        style={{
          backgroundColor: "#F8FAFC",
          borderRadius: 12,
          padding: 16,
          borderWidth: 1,
          borderColor: "#E2E8F0",
          marginTop: 16,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#475569",
            marginBottom: 8,
          }}
        >
          Why we ask for these details
        </Text>
        <Text style={{ fontSize: 14, color: "#64748B", lineHeight: 20 }}>
          • We use your name on your profile and emails{"\n"}• DOB and gender
          help us personalize reminders (optional){"\n"}• Email is used to sign
          in and for progress updates
        </Text>
      </View>
    </View>
  );
}
