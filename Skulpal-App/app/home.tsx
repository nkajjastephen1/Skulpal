import { AntDesign, Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* First type of text */}
      <Text style={styles.heading}>Welcome to Skulpal</Text>
      {/* Second type of text */}
      <Text style={styles.paragraph}>
        Your intelligent Assistant for Uganda's Curriculum
      </Text>

      {/* First row */}
      <View style={styles.row}>
        <TouchableOpacity onPress={() => router.push("/ask-questions")} style={[styles.button, styles.blueButton]} activeOpacity={0.8}>
          <Ionicons name="chatbubble-outline" size={35} color="white" />
          <Text style={styles.buttonText}>Ask Questions</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/generate-quizzes")} style={[styles.button, styles.greenButton]} activeOpacity={0.8}>
          <Feather name="list" size={35} color="white" />
          <Text style={styles.buttonText}>Generate Quizzes</Text>
        </TouchableOpacity>
      </View>

      {/* Second row */}
      <View style={styles.row}>
        <TouchableOpacity style={[styles.button, styles.purpleButton]} activeOpacity={0.8}>
          <MaterialCommunityIcons name="text-box-outline" size={35} color="white" />
          <Text style={styles.buttonText}>Summarize Text</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.orangeButton]} activeOpacity={0.8}>
          <AntDesign name="upload" size={35} color="white" />
          <Text style={styles.buttonText}>Upload Documents</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "navy",
    textAlign: "center",
  },
  paragraph: {
    fontSize: 16,
    color: "gray",
    marginTop: 10,
    textAlign: "center",
    marginBottom: 40,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    width: 150,
    height: 150,
    borderRadius: 15,
  },
  blueButton: {
    backgroundColor: "blue",
  },
  greenButton: {
    backgroundColor: "green",
  },
  purpleButton: {
    backgroundColor: "#9b59b6",
  },
  orangeButton: {
    backgroundColor: "#e67e22",
  },
  buttonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
});

