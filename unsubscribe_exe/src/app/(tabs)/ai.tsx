import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Ai = () => {
    return (
        <ScrollView contentContainerStyle={globalStyles.container}>
            <Text>Ai Page</Text>
        </ScrollView>
    )
}

export default Ai