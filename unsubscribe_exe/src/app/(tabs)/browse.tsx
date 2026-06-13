import { globalStyles, colors } from "@/styles/global";
import { View, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import SearchHeader from "@/components/SearchHeader";

const Browse = () => {
    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top', 'left', 'right']}>
            <View>
                <SearchHeader/>
            </View>
            <ScrollView contentContainerStyle={globalStyles.container}>
                <Text>Browse Page</Text>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Browse