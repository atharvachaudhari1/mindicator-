// app/index.tsx - Landing page (redirect removed to fix web blank screen)
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { height } = Dimensions.get("window");
const imageHeight = height > 0 ? height * 0.6 : 400;

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/farmer.jpg")}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.bottomSection}>
        <Image
          source={require("../assets/logo.jpg")}
          style={styles.logo}
          resizeMode="cover"
        />
        <View style={styles.contentWrapper}>
          <Text style={styles.title}>TraceRoots</Text>
          <Text style={styles.tagline}>Authenticity. Sustainability. Traceability.</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  image: {
    width: "100%",
    height: imageHeight,
    overflow: "hidden",
  },
  bottomSection: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#01280dff",
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 20,
    marginTop: -30,
  },
  contentWrapper: {
    alignItems: "center",
    marginTop: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 3,
  },
  tagline: {
    fontSize: 16,
    fontWeight: "400",
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 18,
    paddingHorizontal: 100,
    borderRadius: 40,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
