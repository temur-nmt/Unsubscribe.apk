import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import SwitchPageButton from "@/components/SwitchPageButton";

const Account = () => {
    return (
        <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 10, paddingBottom: 30}]}>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Data and Privacy</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/" buttonContent="Recommendation and Preferences"/>
                    <SwitchPageButton page="/" buttonContent="Manage Login"/>
                    <SwitchPageButton page="/" buttonContent="Seller data sharing preferences"/>
                    <SwitchPageButton page="/" buttonContent="Data used between services"/>
                    <SwitchPageButton page="/" buttonContent="Cookies and advertising services"/>
                    <SwitchPageButton page="/" buttonContent="Request your Data"/>
                    <SwitchPageButton page="/" buttonContent="Transfer your Data"/>
                    <SwitchPageButton isLast page="/" buttonContent="Privacy Notice"/>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Rewards and Savings</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/" buttonContent="Gift card balance"/>
                    <SwitchPageButton page="/" buttonContent="Subscribe & Save"/>
                    <SwitchPageButton isLast page="/" buttonContent="Shop with points"/>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Account Settings</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/" buttonContent="Your payments"/>
                    <SwitchPageButton page="/" buttonContent="Membership and Subscriptions"/>
                    <SwitchPageButton page="/" buttonContent="Your addresses"/>
                    <SwitchPageButton page="/" buttonContent="Connected devices"/>
                    <SwitchPageButton page="/" buttonContent="Incognito Browsing history"/>
                    <SwitchPageButton page="/" buttonContent="Ad preferences"/>
                    <SwitchPageButton page="/" buttonContent="Digital content library"/>
                    <SwitchPageButton page="/" buttonContent="1-click settings"/>
                    <SwitchPageButton page="/" buttonContent="Login and security"/>
                    <SwitchPageButton isLast page="/" buttonContent="Advanced settings"/>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Other</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/" buttonContent="Your content"/>
                    <SwitchPageButton page="/" buttonContent="Your garage"/>
                    <SwitchPageButton page="/" buttonContent="Your reccomendations"/>
                    <SwitchPageButton isLast page="/" buttonContent="Your interests"/>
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