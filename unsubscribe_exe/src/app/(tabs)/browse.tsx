import { globalStyles, colors } from "@/styles/global";
import { View, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const Browse = () => {
    return (
        <ScrollView contentContainerStyle={globalStyles.container}>
            <Text>Browse Page</Text>
        </ScrollView>
    )
}

export default Browse