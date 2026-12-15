import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";

const tips = [
  {
    icon: "💰",
    title: "Create a Monthly Budget",
    description:
      "Decide how much money you can spend each month. Divide it into food, travel, shopping and other expenses.",
  },
  {
    icon: "📊",
    title: "Track Every Expense",
    description:
      "Record even small purchases. Tracking expenses helps you understand where your money goes.",
  },
  {
    icon: "🎯",
    title: "Set Saving Goals",
    description:
      "Decide how much money you want to save every month and try to achieve your target.",
  },
  {
    icon: "🛍️",
    title: "Avoid Unnecessary Shopping",
    description:
      "Before purchasing something, ask yourself whether you really need it.",
  },
  {
    icon: "🍱",
    title: "Save on Daily Expenses",
    description:
      "Carry homemade food, use student discounts and plan your travel to reduce daily spending.",
  },
  {
    icon: "📅",
    title: "Review Your Spending",
    description:
      "Check your expenses regularly and identify areas where you can save more money.",
  },
];

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Financial Guide 📚</Text>
        <Text style={styles.subtitle}>
          Learn smart ways to manage your money as a student.
        </Text>
      </View>

      <View style={styles.highlight}>
        <Text style={styles.highlightTitle}>Smart Spending Starts Here!</Text>
        <Text style={styles.highlightText}>
          Small savings today can help you achieve bigger financial goals
          tomorrow.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Money Management Tips</Text>

      {tips.map((tip, index) => (
        <View style={styles.card} key={index}>
          <Text style={styles.icon}>{tip.icon}</Text>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{tip.title}</Text>
            <Text style={styles.cardDescription}>{tip.description}</Text>
          </View>
        </View>
      ))}

      <View style={styles.footer}>
        <Text style={styles.footerTitle}>
          Be Smart. Spend Wisely. Save More!
        </Text>
        <Text style={styles.footerText}>
          Student Expense Manager helps you build better financial habits.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F3FA",
  },
  header: {
    padding: 25,
    paddingTop: 35,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#6C4AB6",
  },
  subtitle: {
    fontSize: 14,
    color: "#777",
    marginTop: 8,
    lineHeight: 21,
  },
  highlight: {
    backgroundColor: "#6C4AB6",
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 16,
  },
  highlightTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
  },
  highlightText: {
    color: "#F0EAFE",
    fontSize: 14,
    marginTop: 10,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#333",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginVertical: 7,
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  icon: {
    fontSize: 29,
    marginRight: 14,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6C4AB6",
  },
  cardDescription: {
    fontSize: 13,
    color: "#666",
    marginTop: 6,
    lineHeight: 20,
  },
  footer: {
    margin: 20,
    padding: 20,
    backgroundColor: "#EAE3F8",
    borderRadius: 14,
    alignItems: "center",
  },
  footerTitle: {
    color: "#6C4AB6",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  footerText: {
    color: "#666",
    textAlign: "center",
    fontSize: 13,
    marginTop: 8,
  },
});
