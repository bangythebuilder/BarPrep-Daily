import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Check, Search } from "lucide-react-native";

// Database of US Law Schools
const US_LAW_SCHOOLS = [
  "Harvard Law School",
  "Yale Law School",
  "Stanford Law School",
  "Columbia Law School",
  "University of Chicago Law School",
  "New York University School of Law",
  "University of Pennsylvania Carey Law School",
  "University of Virginia School of Law",
  "Northwestern Pritzker School of Law",
  "University of California, Berkeley School of Law",
  "University of Michigan Law School",
  "Duke University School of Law",
  "Georgetown University Law Center",
  "Cornell Law School",
  "University of California, Los Angeles School of Law",
  "Vanderbilt University Law School",
  "Washington University in St. Louis School of Law",
  "Boston University School of Law",
  "University of Notre Dame Law School",
  "George Washington University Law School",
  "University of Minnesota Law School",
  "Boston College Law School",
  "Emory University School of Law",
  "University of Texas at Austin School of Law",
  "University of Southern California Gould School of Law",
  "University of California, Irvine School of Law",
  "Fordham University School of Law",
  "Ohio State University Moritz College of Law",
  "University of Washington School of Law",
  "University of California, Davis School of Law",
  "University of Wisconsin Law School",
  "University of Alabama School of Law",
  "University of Arizona James E. Rogers College of Law",
  "Arizona State University Sandra Day O'Connor College of Law",
  "University of Arkansas School of Law",
  "University of Colorado Law School",
  "University of Connecticut School of Law",
  "University of Delaware School of Law",
  "Florida International University College of Law",
  "University of Florida Levin College of Law",
  "Florida State University College of Law",
  "University of Georgia School of Law",
  "University of Hawaii at Manoa William S. Richardson School of Law",
  "University of Idaho College of Law",
  "University of Illinois Chicago School of Law",
  "Indiana University Maurer School of Law",
  "University of Iowa College of Law",
  "University of Kansas School of Law",
  "University of Kentucky J. David Rosenberg College of Law",
  "Louisiana State University Paul M. Hebert Law Center",
  "University of Maine School of Law",
  "University of Maryland Francis King Carey School of Law",
  "University of Massachusetts School of Law",
  "University of Mississippi School of Law",
  "University of Missouri School of Law",
  "University of Montana School of Law",
  "University of Nebraska College of Law",
  "University of Nevada, Las Vegas, William S. Boyd School of Law",
  "University of New Hampshire Franklin Pierce School of Law",
  "Rutgers Law School",
  "University of New Mexico School of Law",
  "University of North Carolina School of Law",
  "University of North Dakota School of Law",
  "University of Oklahoma College of Law",
  "University of Oregon School of Law",
  "University of Puerto Rico School of Law",
  "University of South Carolina School of Law",
  "University of South Dakota School of Law",
  "University of Tennessee College of Law",
  "University of Utah S.J. Quinney College of Law",
  "University of Vermont School of Law",
  "University of Wyoming College of Law",
];

export default function LawSchoolStep({
  lawSchool,
  setLawSchool,
  graduationYear,
  setGraduationYear,
}) {
  const currentYear = new Date().getFullYear();
  const didNotAttend = lawSchool === "Did not attend law school";
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleDidNotAttendToggle = () => {
    if (didNotAttend) {
      setLawSchool("");
      setGraduationYear("");
    } else {
      setLawSchool("Did not attend law school");
      setGraduationYear("N/A");
    }
    setShowSuggestions(false);
  };

  const handleLawSchoolInputChange = (text) => {
    setLawSchool(text);
    setSearchQuery(text);
    setShowSuggestions(text.length > 0 && !didNotAttend);
  };

  const filteredSchools = useMemo(() => {
    if (!searchQuery.trim()) return US_LAW_SCHOOLS.slice(0, 10);

    return US_LAW_SCHOOLS.filter((school) =>
      school.toLowerCase().includes(searchQuery.toLowerCase()),
    ).slice(0, 10);
  }, [searchQuery]);

  const selectSchool = (school) => {
    setLawSchool(school);
    setSearchQuery(school);
    setShowSuggestions(false);
  };

  const generateYears = () => {
    const years = [];
    // Add years from 5 years ago to 10 years in the future
    for (let year = currentYear - 5; year <= currentYear + 10; year++) {
      years.push(year.toString());
    }
    return years;
  };

  const years = generateYears();

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingHorizontal: 20 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          color: "#1F2937",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        Educational Background
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#6B7280",
          textAlign: "center",
          lineHeight: 22,
          marginBottom: 32,
        }}
      >
        Tell us about your law school experience to personalize your study plan.
      </Text>

      {/* Did Not Attend Law School Option */}
      <TouchableOpacity
        onPress={handleDidNotAttendToggle}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: didNotAttend ? "#DCFCE7" : "#FFFFFF",
          borderWidth: 2,
          borderColor: didNotAttend ? "#10B981" : "#E5E7EB",
          borderRadius: 16,
          padding: 16,
          marginBottom: 24,
        }}
      >
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            borderWidth: 2,
            borderColor: didNotAttend ? "#10B981" : "#D1D5DB",
            backgroundColor: didNotAttend ? "#10B981" : "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 12,
          }}
        >
          {didNotAttend && <Check color="#FFFFFF" size={16} strokeWidth={3} />}
        </View>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: didNotAttend ? "#065F46" : "#6B7280",
            flex: 1,
          }}
        >
          I did not attend law school
        </Text>
      </TouchableOpacity>

      {/* Law School Search Input - Hidden if "Did Not Attend" is selected */}
      {!didNotAttend && (
        <View style={{ marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 8,
            }}
          >
            Law School
          </Text>
          <View style={{ position: "relative" }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#FFFFFF",
                borderWidth: 2,
                borderColor: lawSchool ? "#3B82F6" : "#E5E7EB",
                borderRadius: 12,
                paddingLeft: 16,
                paddingRight: 16,
                paddingVertical: 4,
              }}
            >
              <Search color="#9CA3AF" size={16} style={{ marginRight: 8 }} />
              <TextInput
                value={lawSchool}
                onChangeText={handleLawSchoolInputChange}
                onFocus={() => setShowSuggestions(lawSchool.length > 0)}
                placeholder="Search for your law school..."
                style={{
                  flex: 1,
                  fontSize: 16,
                  color: "#1F2937",
                  paddingVertical: 12,
                }}
              />
            </View>

            {/* Search Results Dropdown */}
            {showSuggestions && filteredSchools.length > 0 && (
              <View
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  backgroundColor: "#FFFFFF",
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  borderRadius: 8,
                  marginTop: 4,
                  maxHeight: 200,
                  zIndex: 1000,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 5,
                }}
              >
                <FlatList
                  data={filteredSchools}
                  keyExtractor={(item, index) => `${item}-${index}`}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => selectSchool(item)}
                      style={{
                        padding: 12,
                        borderBottomWidth: 1,
                        borderBottomColor: "#F3F4F6",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          color: "#1F2937",
                        }}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  )}
                  style={{ flexGrow: 0 }}
                />
              </View>
            )}
          </View>
        </View>
      )}

      {/* Graduation Year Picker - Hidden if "Did Not Attend" is selected */}
      {!didNotAttend && (
        <View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1F2937",
              marginBottom: 8,
            }}
          >
            Graduation Year
          </Text>
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 2,
              borderColor: graduationYear ? "#3B82F6" : "#E5E7EB",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Picker
              selectedValue={graduationYear || currentYear.toString()}
              onValueChange={(itemValue) => setGraduationYear(itemValue)}
              style={{
                height: 50,
                color: "#1F2937",
              }}
            >
              <Picker.Item label="Select graduation year..." value="" />
              {years.map((year) => (
                <Picker.Item key={year} label={year} value={year} />
              ))}
            </Picker>
          </View>
        </View>
      )}
    </ScrollView>
  );
}
