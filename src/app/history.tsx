import React, { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "student_expenses";

type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  date?: string;
};

export default function HistoryScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || expense.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const loadExpenses = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);

      if (saved !== null) {
        setExpenses(JSON.parse(saved));
      }
    } catch (error) {
      Alert.alert("Error", "Could not load expense history.");
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadExpenses();
    }, []),
  );

  const deleteExpense = (id: number) => {
    Alert.alert("Delete Expense", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const updated = expenses.filter((item) => item.id !== id);

          setExpenses(updated);

          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Expense History 📜</Text>

      <Text style={styles.subtitle}>Your previous transactions</Text>

      <TextInput
        placeholder="Search expenses..."
        value={searchText}
        onChangeText={setSearchText}
        style={{
          backgroundColor: "#FFFFFF",
          padding: 15,
          borderRadius: 12,
          marginTop: 15,
          marginBottom: 15,
          fontSize: 16,
        }}
      />

      <View
        style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 15 }}
      >
        {["All", ...Array.from(new Set(expenses.map((e) => e.category)))].map(
          (category) => (
            <Text
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={{
                backgroundColor:
                  selectedCategory === category ? "#6C4AB6" : "#FFFFFF",
                color: selectedCategory === category ? "#FFFFFF" : "#333333",
                padding: 10,
                borderRadius: 20,
                marginRight: 8,
                marginBottom: 8,
                overflow: "hidden",
              }}
            >
              {category}
            </Text>
          ),
        )}
      </View>

      {isLoading ? (
        <Text style={styles.empty}>Loading expenses...</Text>
      ) : expenses.length === 0 ? (
        <Text style={styles.empty}>
          No expenses found. Add your first expense!
        </Text>
      ) : (
        filteredExpenses.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.details}>
              <Text style={styles.title}>{item.title}</Text>

              <Text style={styles.category}>{item.category}</Text>

              <Text style={styles.date}>
                {item.date
                  ? new Date(item.date).toLocaleDateString()
                  : "Date unavailable"}
              </Text>
            </View>

            <View style={styles.right}>
              <Text style={styles.amount}>
                ₹{Number(item.amount).toFixed(2)}
              </Text>

              <TouchableOpacity onPress={() => deleteExpense(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5FA",
    padding: 25,
    paddingTop: 60,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#29245C",
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    marginTop: 15,
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#29245C",
  },
  category: {
    fontSize: 14,
    color: "#888",
    marginTop: 5,
  },
  date: {
    fontSize: 12,
    color: "#999",
    marginTop: 5,
  },
  right: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6955C8",
  },
  delete: {
    color: "#E05252",
    marginTop: 10,
    fontWeight: "bold",
  },
  empty: {
    fontSize: 16,
    color: "#888",
    marginTop: 30,
    textAlign: "center",
  },
});
