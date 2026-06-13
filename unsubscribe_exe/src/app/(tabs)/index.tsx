import { Text, ScrollView, View, StyleSheet, Platform } from "react-native";
import { globalStyles } from "@/styles/global";
import { SafeAreaView } from "react-native-safe-area-context";

import SearchHeader from "@/components/SearchHeader";

const Home = () => {
  return (
    <SafeAreaView style={globalStyles.safeArea} edges={['top', 'left', 'right']}>
      <View>
        <SearchHeader/>
      </View>
      <ScrollView contentContainerStyle={globalStyles.container}>
        <Text style={homeStyles.text}>Home Page: Running on {Platform.OS}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Home

const homeStyles = StyleSheet.create({
    text: {
      fontWeight: "bold"
    }
});
