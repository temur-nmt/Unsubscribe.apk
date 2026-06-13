import { Text, ScrollView, View, StyleSheet, Platform } from "react-native";
import { globalStyles } from "@/styles/global";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
      <ScrollView contentContainerStyle={globalStyles.container}>
        <Text style={homeStyles.text}>Home Page: Running on {Platform.OS}</Text>
      </ScrollView>
  );
}

export default Home

const homeStyles = StyleSheet.create({
    text: {
      fontWeight: "bold"
    }
});
