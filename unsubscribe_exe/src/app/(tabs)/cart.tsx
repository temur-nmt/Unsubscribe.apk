import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const Cart = () => {
    return (
        <ScrollView contentContainerStyle={globalStyles.container}>
            <Text>Cart Page</Text>
        </ScrollView>
    )
}

export default Cart