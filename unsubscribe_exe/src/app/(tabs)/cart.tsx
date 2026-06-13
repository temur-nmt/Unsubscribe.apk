import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import SearchHeader from "@/components/SearchHeader";


const Cart = () => {
    return (
        <SafeAreaView style={globalStyles.safeArea} edges={['top', 'left', 'right']}>
            <View>
                <SearchHeader/>
            </View>
            <ScrollView contentContainerStyle={globalStyles.container}>
                <Text>Cart Page</Text>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Cart