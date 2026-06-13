import SearchHeader from "@/components/SearchHeader";
import { globalStyles } from "@/styles/global";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return(
    <SafeAreaView style={[globalStyles.safeArea, { backgroundColor: '#f3f4f6' }]} edges={['top', 'left', 'right']}>
      <SearchHeader/>
      <Stack screenOptions={{headerShown: false, animation: "fade"}}>
        <Stack.Screen name="(tabs)"/>
      </Stack>
    </SafeAreaView> 
  )
}
