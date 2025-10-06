import React from "react";
import { View, Text, TouchableOpacity, Modal } from "react-native";
import { Calendar } from "lucide-react-native";
import { Calendar as CalendarComponent } from "react-native-calendars";

export default function ExamDateStep({
  examDate,
  handleSetExamDate,
  setExamDate,
  showDatePicker,
  setShowDatePicker,
  handleDateSelect,
}) {
  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 3);
  const maxDateString = maxDate.toISOString().split("T")[0];

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 30); // Minimum 30 days from today
  const minDateString = minDate.toISOString().split("T")[0];

  return (
    <View style={{ paddingHorizontal: 20, alignItems: "center" }}>
      <Text
        style={{
          fontSize: 18,
          color: "#6B7280",
          textAlign: "center",
          marginBottom: 32,
        }}
      >
        When is your bar exam? This helps us show your countdown and track your
        progress.
      </Text>

      <TouchableOpacity
        onPress={handleSetExamDate}
        style={{
          backgroundColor: examDate ? "#3B82F6" : "#FFFFFF",
          borderWidth: 2,
          borderColor: "#3B82F6",
          borderRadius: 16,
          padding: 24,
          width: "100%",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <Calendar
          color={examDate ? "#FFFFFF" : "#3B82F6"}
          size={32}
          style={{ marginBottom: 12 }}
        />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: examDate ? "#FFFFFF" : "#3B82F6",
            marginBottom: 4,
          }}
        >
          {examDate
            ? examDate.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : "Set Exam Date"}
        </Text>
        {examDate && (
          <Text style={{ fontSize: 14, color: "#DBEAFE" }}>Tap to change</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setExamDate(null)}
        style={{ padding: 12 }}
      >
        <Text style={{ fontSize: 16, color: "#6B7280", textAlign: "center" }}>
          Skip for now
        </Text>
      </TouchableOpacity>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
          {/* Modal Header */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 20,
              borderBottomWidth: 1,
              borderBottomColor: "#E5E7EB",
            }}
          >
            <TouchableOpacity onPress={() => setShowDatePicker(false)}>
              <Text style={{ fontSize: 16, color: "#6B7280" }}>Cancel</Text>
            </TouchableOpacity>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#1F2937",
              }}
            >
              Select Exam Date
            </Text>
            <View style={{ width: 60 }} />
          </View>

          {/* Calendar */}
          <View style={{ flex: 1, padding: 20 }}>
            <Text
              style={{
                fontSize: 16,
                color: "#6B7280",
                textAlign: "center",
                marginBottom: 20,
                lineHeight: 22,
              }}
            >
              Choose your bar exam date to help us create the perfect study
              schedule for you.
            </Text>

            <CalendarComponent
              onDayPress={handleDateSelect}
              minDate={minDateString}
              maxDate={maxDateString}
              markedDates={{
                [examDate?.toISOString().split("T")[0]]: {
                  selected: true,
                  selectedColor: "#3B82F6",
                  selectedTextColor: "#FFFFFF",
                },
              }}
              theme={{
                backgroundColor: "#FFFFFF",
                calendarBackground: "#FFFFFF",
                textSectionTitleColor: "#1F2937",
                selectedDayBackgroundColor: "#3B82F6",
                selectedDayTextColor: "#FFFFFF",
                todayTextColor: "#3B82F6",
                dayTextColor: "#1F2937",
                textDisabledColor: "#D1D5DB",
                dotColor: "#3B82F6",
                selectedDotColor: "#FFFFFF",
                arrowColor: "#3B82F6",
                monthTextColor: "#1F2937",
                indicatorColor: "#3B82F6",
                textDayFontFamily: "System",
                textMonthFontFamily: "System",
                textDayHeaderFontFamily: "System",
                textDayFontWeight: "400",
                textMonthFontWeight: "600",
                textDayHeaderFontWeight: "500",
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 14,
              }}
              enableSwipeMonths={true}
              firstDay={0} // Sunday = 0, Monday = 1
              hideExtraDays={false}
              showWeekNumbers={false}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
