import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  date?: string;
};

const STORAGE_KEY = "student_expenses";

const sampleExpenses: Expense[] = [
  { id: 1, title: "Lunch", amount: 120, category: "Food" },
  { id: 2, title: "Bus Fare", amount: 40, category: "Travel" },
  { id: 3, title: "Notebook", amount: 80, category: "Study" },
];

export default function HomeScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [budget, setBudget] = useState("5000");
  const [budgetLoaded, setBudgetLoaded] = useState(false);

  // LOAD EXPENSES WHEN APP OPENS
  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const savedExpenses = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedExpenses !== null) {
          setExpenses(JSON.parse(savedExpenses));
        } else {
          setExpenses(sampleExpenses);
        }
      } catch (error) {
        Alert.alert("Error", "Could not load expenses.");
        setExpenses(sampleExpenses);
      } finally {
        setIsLoaded(true);
      }
    };

    loadExpenses();
  }, []);

  // SAVE EXPENSES WHENEVER THEY CHANGE
  useEffect(() => {
    if (!isLoaded) return;

    const saveExpenses = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
      } catch (error) {
        Alert.alert("Error", "Could not save expenses.");
      }
    };

    saveExpenses();
  }, [expenses, isLoaded]);
  // LOAD SAVED BUDGET
  useEffect(() => {
    const loadBudget = async () => {
      try {
        const savedBudget = await AsyncStorage.getItem("student_budget");

        if (savedBudget !== null) {
          setBudget(savedBudget);
        }
      } catch (error) {
        Alert.alert("Error", "Could not load budget.");
      } finally {
        setBudgetLoaded(true);
      }
    };

    loadBudget();
  }, []);

  // SAVE BUDGET
  useEffect(() => {
    if (!budgetLoaded) return;

    const saveBudget = async () => {
      try {
        await AsyncStorage.setItem("student_budget", budget);
      } catch (error) {
        Alert.alert("Error", "Could not save budget.");
      }
    };

    saveBudget();
  }, [budget, budgetLoaded]);

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = expenses.filter((item) => {
    if (!item.date) return false;

    const expenseDate = new Date(item.date);

    return (
      expenseDate.getMonth() === currentMonth &&
      expenseDate.getFullYear() === currentYear
    );
  });

  const monthlyTotal = monthlyExpenses.reduce(
    (sum, item) => sum + item.amount,
    0,
  );
  const budgetAmount = Number(budget) || 0;

  const remainingBudget = budgetAmount - monthlyTotal;

  const budgetPercentage =
    budgetAmount > 0 ? (monthlyTotal / budgetAmount) * 100 : 0;

  const categories = ["Food", "Travel", "Study", "Other"];

  const categoryTotals = categories.map((item) => {
    const categoryAmount = monthlyExpenses
      .filter((expense) => expense.category === item)
      .reduce((sum, expense) => sum + expense.amount, 0);

    const percentage =
      monthlyTotal > 0 ? (categoryAmount / monthlyTotal) * 100 : 0;

    return {
      name: item,
      amount: categoryAmount,
      percentage: percentage,
    };
  });

  const highestCategory = [...categoryTotals].sort(
    (a, b) => b.amount - a.amount,
  )[0];

  const addExpense = () => {
    if (!title.trim() || !amount.trim()) {
      Alert.alert("Missing details", "Please enter expense name and amount.");
      return;
    }

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      Alert.alert("Invalid amount", "Please enter a valid amount.");
      return;
    }

    setExpenses((previous) => [
      {
        id: Date.now(),
        title: title.trim(),
        amount: value,
        category: category,
        date: new Date().toISOString(),
      },
      ...previous,
    ]);

    setTitle("");
    setAmount("");

    Alert.alert("Success", "Expense added successfully!");
  };

  const deleteExpense = (id: number) => {
    setExpenses((previous) => previous.filter((item) => item.id !== id));
  };

  if (!isLoaded) {
    return (
      <View style={styles.loading}>
        <Text style={styles.heading}>Loading Expenses...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, Student! 👋</Text>
        <Text style={styles.heading}>My Expenses</Text>
        <Text style={styles.subtitle}>Manage your money wisely.</Text>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.cardLabel}>Total Expenses</Text>
        <Text style={styles.balance}>₹{total.toFixed(2)}</Text>
        <Text style={styles.cardFooter}>Your spending overview</Text>
      </View>

      {/* MONTHLY BUDGET SECTION */}
      <View style={styles.budgetCard}>
        <Text style={styles.budgetTitle}>Monthly Budget 💰</Text>

        <Text style={styles.budgetAmount}>₹{budgetAmount.toFixed(0)}</Text>

        <Text style={styles.budgetSubtitle}>
          Set your monthly spending limit
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter monthly budget"
          keyboardType="decimal-pad"
          value={budget}
          onChangeText={setBudget}
        />

        <View style={styles.budgetDetails}>
          <Text style={styles.budgetText}>
            Spent: ₹{monthlyTotal.toFixed(0)}
          </Text>

          <Text style={styles.budgetText}>
            Remaining: ₹{remainingBudget.toFixed(0)}
          </Text>
        </View>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${Math.min(Math.max(budgetPercentage, 0), 100)}%`,
              },
            ]}
          />
        </View>

        <Text style={styles.budgetSubtitle}>
          {budgetPercentage.toFixed(0)}% of your budget used
        </Text>

        {remainingBudget < 0 && (
          <Text style={styles.warningText}>
            ⚠️ You have exceeded your monthly budget!
          </Text>
        )}
      </View>

      {/* CATEGORY ANALYTICS */}
      <View style={styles.analyticsCard}>
        <Text style={styles.analyticsTitle}>Spending by Category 📊</Text>

        {categoryTotals.map((item) => (
          <View key={item.name} style={styles.categoryAnalytics}>
            <View style={styles.analyticsRow}>
              <Text style={styles.analyticsName}>{item.name}</Text>

              <Text style={styles.analyticsAmount}>
                ₹{item.amount.toFixed(0)}
              </Text>
            </View>

            <View style={styles.analyticsProgress}>
              <View
                style={[styles.analyticsFill, { width: `${item.percentage}%` }]}
              />
            </View>

            <Text style={styles.analyticsPercentage}>
              {item.percentage.toFixed(0)}% of monthly spending
            </Text>
          </View>
        ))}

        <Text style={styles.highestCategory}>
          Highest spending:{" "}
          {highestCategory.amount > 0
            ? highestCategory.name
            : "No spending yet"}
        </Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{expenses.length}</Text>
          <Text style={styles.summaryLabel}>Transactions</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            ₹{expenses.length ? (total / expenses.length).toFixed(0) : 0}
          </Text>
          <Text style={styles.summaryLabel}>Average Spend</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Add New Expense</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Expense name (e.g. Food)"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Amount in ₹"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />

        <Text style={styles.categoryLabel}>Choose category</Text>

        <View style={styles.categories}>
          {["Food", "Travel", "Study", "Other"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryButton,
                category === item && styles.selectedCategory,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.selectedCategoryText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.addButton} onPress={addExpense}>
          <Text style={styles.addButtonText}>+ Add Expense</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Recent Transactions</Text>

      {expenses.length === 0 ? (
        <Text style={styles.emptyText}>
          No expenses yet. Add your first expense!
        </Text>
      ) : (
        expenses.map((item) => (
          <View key={item.id} style={styles.expenseItem}>
            <View>
              <Text style={styles.expenseName}>{item.title}</Text>
              <Text style={styles.expenseCategory}>{item.category}</Text>
            </View>

            <View style={styles.expenseRight}>
              <Text style={styles.expenseAmount}>
                - ₹{item.amount.toFixed(2)}
              </Text>

              <TouchableOpacity onPress={() => deleteExpense(item.id)}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5FA",
    padding: 20,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5FA",
  },
  header: {
    marginTop: 45,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 16,
    color: "#777",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#29245C",
    marginTop: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 5,
  },
  balanceCard: {
    backgroundColor: "#6558C8",
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
  },
  cardLabel: {
    color: "#E4E0FF",
    fontSize: 16,
  },
  balance: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginVertical: 12,
  },
  cardFooter: {
    color: "#E4E0FF",
    fontSize: 13,
  },
  summary: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 25,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 15,
  },
  summaryNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6558C8",
  },
  summaryLabel: {
    color: "#777",
    fontSize: 12,
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#29245C",
    marginBottom: 15,
  },
  form: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 16,
    marginBottom: 25,
  },
  input: {
    backgroundColor: "#F5F5FA",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 15,
  },
  categoryLabel: {
    color: "#555",
    marginBottom: 10,
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 18,
  },
  categoryButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: "#F0EFF8",
  },
  selectedCategory: {
    backgroundColor: "#6558C8",
  },
  categoryText: {
    color: "#6558C8",
  },
  selectedCategoryText: {
    color: "#FFFFFF",
  },
  addButton: {
    backgroundColor: "#6558C8",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  expenseItem: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 13,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  expenseName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  expenseCategory: {
    color: "#888",
    marginTop: 5,
    fontSize: 12,
  },
  expenseRight: {
    alignItems: "flex-end",
  },
  expenseAmount: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#E05A5A",
  },
  deleteText: {
    color: "#E05A5A",
    fontSize: 12,
    marginTop: 6,
  },
  emptyText: {
    color: "#888",
    textAlign: "center",
    marginVertical: 20,
  },

  budgetCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 25,
  },
  budgetTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#29245C",
  },
  budgetAmount: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#6558C8",
    marginTop: 10,
  },
  budgetSubtitle: {
    color: "#888",
    fontSize: 12,
    marginTop: 5,
  },
  budgetDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 12,
  },
  budgetText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#555",
  },
  progressBackground: {
    height: 10,
    backgroundColor: "#EAE8F5",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: 10,
    backgroundColor: "#6558C8",
    borderRadius: 10,
  },
  warningText: {
    color: "#E05A5A",
    fontWeight: "bold",
    marginTop: 12,
  },

  analyticsCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 25,
  },
  analyticsTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#29245C",
    marginBottom: 20,
  },
  categoryAnalytics: {
    marginBottom: 18,
  },
  analyticsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  analyticsName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#444",
  },
  analyticsAmount: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#6558C8",
  },
  analyticsProgress: {
    height: 9,
    backgroundColor: "#EAE8F5",
    borderRadius: 10,
    overflow: "hidden",
  },
  analyticsFill: {
    height: 9,
    backgroundColor: "#6558C8",
    borderRadius: 10,
  },
  analyticsPercentage: {
    fontSize: 11,
    color: "#888",
    marginTop: 5,
  },
  highestCategory: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#6558C8",
    marginTop: 5,
  },
});
