import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { AuthAPI } from "../services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLanguage } from "../context/LanguageContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();
  const { t } = useLanguage();

  const handleLogin = async () => {
    setErrorMsg("");
    if (!username.trim() || !password) {
      const msg = "Please enter username and password.";
      setErrorMsg(msg);
      if (Platform.OS === "web") window.alert(msg);
      else Alert.alert("Missing Details", msg);
      return;
    }
    setLoading(true);
    try {
      const data = await AuthAPI.login({ username: username.trim(), password });
      await AsyncStorage.setItem("userToken", data.access_token);
      await AsyncStorage.setItem("userId", String(data.user_id));
      await AsyncStorage.setItem("userRole", data.role);
      await AsyncStorage.setItem("username", username.trim());

      if (data.role === "PROCESSOR") router.replace("/processor/processor_dashboard");
      else if (data.role === "REGULATOR") router.replace("/regulator/regulator_dashboard");
      else if (data.role === "CONSUMER") router.replace("/consumer/consumer_dashboard");
      else if (data.role === "NGO") router.replace("/ngo/dashboard");
      else router.replace("/collector/collector_dashboard");
    } catch (error: any) {
      const detail = error?.response?.data?.detail;
      const msg = typeof detail === "string"
        ? detail
        : Array.isArray(detail)
          ? detail.map((e: any) => e.msg || e.message).join(", ")
          : error?.message || "Cannot reach server. Is backend running at http://localhost:8000?";
      setErrorMsg(msg);
      if (Platform.OS === "web") window.alert("Login Failed: " + msg);
      else Alert.alert("Login Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("login_title")}</Text>

      <Text style={styles.label}>{t("login_username")}</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your username"
        value={username}
        autoCapitalize="none"
        onChangeText={setUsername}
      />

      <Text style={styles.label}>{t("login_password")}</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{t("login_button")}</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/signup")}>
        <Text style={styles.linkText}>Do not have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#15803d",
    textAlign: "center",
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    color: "#374151",
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d1d5db",
    marginBottom: 15,
  },
  errorText: {
    color: "#b91c1c",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#15803d",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  linkText: {
    color: "#15803d",
    marginTop: 15,
    textAlign: "center",
  },
});
