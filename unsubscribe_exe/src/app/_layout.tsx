import SearchHeader from "@/components/SearchHeader";
import { globalStyles } from "@/styles/global";
import { Stack, usePathname } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, createContext, useState } from "react";

export const FrustrationContext = createContext({ 
    clickCount: 0,
    startCounting: () => {},
    stopCounting: () => {},
    resetCount: () => {}
});

export default function RootLayout() {
  const pathname = usePathname(); 
  const [clickCount, setClickCount] = useState(0); 
  const [isCounting, setIsCounting] = useState(false); // NEU: Der An/Aus-Schalter

  useEffect(() => {
    // 2. Er zählt nur noch hoch, wenn die Falle scharfgestellt ist (isCounting === true)
    if (isCounting) {
      setClickCount((prev) => prev + 1);
      console.log(`[Labyrinth aktiv] Klicks: ${clickCount + 1} | Pfad: ${pathname}`);
    }
  }, [pathname]);

  // 3. Die Fernbedienungs-Funktionen
  const startCounting = () => setIsCounting(true);
  const stopCounting = () => setIsCounting(false);
  const resetCount = () => {
      setClickCount(0);
      setIsCounting(false);
  };

  return(
    <FrustrationContext.Provider value={{ clickCount, startCounting, stopCounting, resetCount }}>
      <SafeAreaView style={[globalStyles.safeArea, { backgroundColor: '#f3f4f6' }]} edges={['top', 'left', 'right']}>
        <SearchHeader/>
        <Stack screenOptions={{headerShown: false, animation: "fade"}}>
          <Stack.Screen name="(tabs)"/>
        </Stack>
      </SafeAreaView> 
    </FrustrationContext.Provider>
  )
}
