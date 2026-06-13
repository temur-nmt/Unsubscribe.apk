import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Ai = () => {
    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top', 'left', 'right']}>
            <ScrollView contentContainerStyle={globalStyles.container}>
                <Text>Ai Page</Text>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Ai