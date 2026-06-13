import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import SearchHeader from "@/components/SearchHeader";


const Profile = () => {
    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top', 'left', 'right']}>
            <View>
                <SearchHeader/>
            </View>
            <ScrollView contentContainerStyle={globalStyles.container}>
                <Text>Profile Page</Text>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Profile