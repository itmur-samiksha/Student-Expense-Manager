import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";

export default function ProfileScreen() {
  const [name, setName] = useState("Student");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  // Load saved profile when the screen opens
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem("studentProfile");

      if (savedProfile !== null) {
        const profile = JSON.parse(savedProfile);
        setName(profile.name || "Student");
        setEmail(profile.email || "");
        setCollege(profile.college || "");
      }
    } catch (error) {
      Alert.alert("Error", "Could not load your profile.");
    }
  };

  // Save profile details
  const saveProfile = async () => {
    if (!name.trim()) {
      Alert.alert("Missing details", "Please enter your name.");
      return;
    }

    try {
      const profile = {
        name: name,
        email: email,
        college: college,
      };

      await AsyncStorage.setItem("studentProfile", JSON.stringify(profile));

      setIsEditing(false);
      Alert.alert("Success", "Profile saved successfully!");
    } catch (error) {
      Alert.alert("Error", "Could not save your profile.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.avatar}>👩‍🎓</Text>
        <Text style={styles.heading}>My Profile</Text>
        <Text style={styles.subtitle}>Manage your student details</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          editable={isEditing}
          onChangeText={setName}
          placeholder="Enter your name"
        />

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          value={email}
          editable={isEditing}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
        />

        <Text style={styles.label}>College Name</Text>
        <TextInput
          style={styles.input}
          value={college}
          editable={isEditing}
          onChangeText={setCollege}
          placeholder="Enter your college name"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            if (isEditing) {
              saveProfile();
            } else {
              setIsEditing(true);
            }
          }}
        >
          <Text style={styles.buttonText}>
            {isEditing ? "Save Profile" : "Edit Profile"}
          </Text>
        </TouchableOpacity>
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
    alignItems: "center",
    padding: 30,
  },
  avatar: {
    fontSize: 65,
    marginBottom: 10,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#6C4AB6",
  },
  subtitle: {
    fontSize: 14,
    color: "#777",
    marginTop: 5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    margin: 20,
    padding: 20,
    borderRadius: 15,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 15,
    color: "#333",
  },
  input: {
    backgroundColor: "#F5F3FA",
    padding: 13,
    borderRadius: 10,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#6C4AB6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
