import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";

import SwitchPageButton from "@/components/SwitchPageButton";


const Profile = () => {
    return (
        <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 10}]}>
            <View style={profileStyles.container}>
                <Text style={profileStyles.titles}>Your Orders</Text>
            </View>
            <View style={profileStyles.container}>
                <Text style={profileStyles.titles}>Buy again</Text>
            </View>
            <View style={profileStyles.container}>
                <Text style={profileStyles.titles}>Your Account</Text>
                <Link href="/(subpages)/account">DUMMY BUTTON ACCOUNT</Link>
            </View>
        </ScrollView>
    )
}

export default Profile

const profileStyles = StyleSheet.create({
    titles: {
        fontWeight: "bold",
        fontSize: 32,
    },
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
        paddingLeft: 20,
        paddingRight: 20,
    },
    section: {
        width: "100%"
    }
})