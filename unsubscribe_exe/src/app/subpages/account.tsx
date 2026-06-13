import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import SwitchPageButton from "@/components/SwitchPageButton";


const Account = () => {
    return (
        <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 10}]}>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Data and Privacy</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton page="/" buttonContent="Recommendation and Preferences"/>
                    <SwitchPageButton page="/" buttonContent="Manage Login"/>
                    <SwitchPageButton page="/" buttonContent="Seller data sharing preferences"/>
                    <SwitchPageButton page="/" buttonContent="Data used between services"/>
                    <SwitchPageButton page="/" buttonContent="Cookies and advertising services"/>
                    <SwitchPageButton page="/" buttonContent="Request your Data"/>
                    <SwitchPageButton page="/" buttonContent="Transfer your Data"/>
                    <SwitchPageButton page="/" buttonContent="Privacy Notice"/>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Rewards and Savings</Text>
                <View style={accountStyles.section}>
                    <Text>Gift card balance</Text>
                    <Text>Subscribe & Save</Text>
                    <Text>Shop with points</Text>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Account Settings</Text>
                <View style={accountStyles.section}>
                    <Text>Your payments</Text>
                    <Text>Membership and Subscriptions</Text>
                    <Text>Your addresses</Text>
                    <Text>Connected devices</Text>
                    <Text>Incognito Browsing history</Text>
                    <Text>Ad preferences</Text>
                    <Text>Digital content library</Text>
                    <Text>1-click settings</Text>
                    <Text>Login and security</Text>
                    <Text>Advanced settings</Text>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Other</Text>
                <View style={accountStyles.section}>
                    <Text>Your content</Text>
                    <Text>Your garage</Text>
                    <Text>Your reccomendations</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                    <Text>Your interests</Text>
                </View>
            </View>
        </ScrollView>
    )
}

export default Account

const accountStyles = StyleSheet.create({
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