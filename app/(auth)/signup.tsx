import { Link, router } from "expo-router";
import React, { useState, useEffect } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  View,
  ActivityIndicator,
} from "react-native";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { registerUser, clearError } from "@/store/slices/authSlice";
import { signupSchema } from "@/utils/validation";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);
  const theme = useAppSelector((state) => state.theme.mode);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(tabs)/home");
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (error) {
      setErrors((prev) => ({ ...prev, email: error }));
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleSignup = async () => {
    setErrors({ name: "", email: "", password: "", confirmPassword: "" });

    try {
      await signupSchema.validate({ name, email, password, confirmPassword }, { abortEarly: false });
      const nameParts = name.split(" ");
      const firstName = nameParts[0] || name;
      const lastName = nameParts.slice(1).join(" ") || "";
      
      await dispatch(registerUser({
        username: email.split("@")[0],
        email,
        password,
        firstName,
        lastName,
      })).unwrap();
    } catch (err: any) {
      if (err.inner) {
        // Yup validation errors
        const validationErrors: any = {};
        err.inner.forEach((error: any) => {
          validationErrors[error.path] = error.message;
        });
        setErrors(validationErrors);
      } else {
        // API errors
        setErrors((prev) => ({ ...prev, email: err.message || "Registration failed" }));
      }
    }
  };

  const isDark = theme === "dark";
  const containerStyle = [styles.container, isDark && styles.containerDark];
  const textStyle = [styles.welcomeText, isDark && styles.textDark];
  const inputStyle = [styles.input, isDark && styles.inputDark];

  return (
    <SafeAreaView style={containerStyle}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.innerContainer}>
          <View
            style={{
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            <Image
              style={styles.Logo}
              source={require("../../assets/images/logo.png")}
            />

            <Text style={textStyle}>
            Join Us and Dive Into Amazing Movies!
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Name"
              placeholderTextColor={isDark ? "#999" : "#666"}
              style={inputStyle}
              value={name}
              onChangeText={(text) => setName(text)}
            />
            {errors.name ? (
              <Text style={styles.errorText}>{errors.name}</Text>
            ) : null}
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Email"
              placeholderTextColor={isDark ? "#999" : "#666"}
              style={inputStyle}
              value={email}
              onChangeText={(text) => setEmail(text)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email ? (
              <Text style={styles.errorText}>{errors.email}</Text>
            ) : null}
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Password"
              placeholderTextColor={isDark ? "#999" : "#666"}
              style={inputStyle}
              value={password}
              onChangeText={(text) => setPassword(text)}
              secureTextEntry
            />
            {errors.password ? (
              <Text style={styles.errorText}>{errors.password}</Text>
            ) : null}
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor={isDark ? "#999" : "#666"}
              style={inputStyle}
              value={confirmPassword}
              onChangeText={(text) => setConfirmPassword(text)}
              secureTextEntry
            />
            {errors.confirmPassword ? (
              <Text style={styles.errorText}>{errors.confirmPassword}</Text>
            ) : null}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.button} 
              onPress={handleSignup}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.inputbuttontext}>Sign-up</Text>
              )}
            </TouchableOpacity>
          </View>

          <View>
            <Text style={[styles.linkText, isDark && styles.textDark]}>
              Already Have an Account?{" "}
              <Link href={"/signin"}>
                <Text style={styles.link}>
                  SignIn
                </Text>
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    fontFamily: "SpaceMono",
    marginTop: 10,
  },
  containerDark: {
    backgroundColor: "#1a1a1a",
  },
  scrollContent: {
    padding: 16,
    fontFamily: "SpaceMono",
  },
  innerContainer: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    marginTop: 20,
    fontFamily: "SpaceMono",
  },
  inputContainer: {
    width: "100%",
    paddingHorizontal: 16,
    fontFamily: "SpaceMono",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: "#DE3163",
    borderRadius: 40,
    paddingHorizontal: 10,
    width: "90%",
    marginTop: 30,
    fontFamily: "SpaceMono",
    backgroundColor: "white",
    color: "#000",
  },
  inputDark: {
    backgroundColor: "#2a2a2a",
    borderColor: "#DE3163",
    color: "#fff",
  },
  buttonContainer: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    fontFamily: "SpaceMono",
  },
  button: {
    backgroundColor: "#DE3163",
    padding: 10,
    borderRadius: 40,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    width: "70%",
    fontFamily: "SpaceMono",
  },
  inputbuttontext: {
    fontWeight: "300",
    color: "white",
    fontSize: 22,
  },
  Logo: {
    height: 50,
    width: 50,
    margin: 20,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 5,
  },
  welcomeText: {
    color: "#808080",
    fontFamily: "SpaceMono",
    fontSize: 17,
  },
  textDark: {
    color: "#ccc",
  },
  linkText: {
    fontFamily: "SpaceMono",
    paddingTop: 10,
  },
  link: {
    color: "#DE3163",
    fontWeight: "bold",
    fontFamily: "SpaceMono",
  },
});

export default Signup;
