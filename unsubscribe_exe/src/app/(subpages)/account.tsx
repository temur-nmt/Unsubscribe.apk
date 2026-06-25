import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View, StyleSheet } from "react-native";

import SwitchPageButton from "@/components/SwitchPageButton";

const Account = () => {
    return (
        <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 10, paddingBottom: 30}]}>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Data and Privacy</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/(dead-end)/recommendation-and-preferences" buttonContent="Recommendation and Preferences"/>
                    <SwitchPageButton page="/(dead-end)/manage-login" buttonContent="Manage Login"/>
                    <SwitchPageButton page="/(dead-end)/seller-data-sharing-preferences" buttonContent="Seller data sharing preferences"/>
                    <SwitchPageButton page="/(dead-end)/data-used-between-services" buttonContent="Data used between services"/>
                    <SwitchPageButton page="/(subpages)/manage-service-agreement" buttonContent="Manage Service Agreement"/>
                    <SwitchPageButton page="/(dead-end)/cookies-and-advertising-services" buttonContent="Cookies and advertising services"/>
                    <SwitchPageButton page="/(dead-end)/request-your-data" buttonContent="Request your Data"/>
                    <SwitchPageButton page="/(dead-end)/transfer-your-data" buttonContent="Transfer your Data"/>
                    <SwitchPageButton isLast page="/(dead-end)/privacy-notice" buttonContent="Privacy Notice"/>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Rewards and Savings</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/(dead-end)/gift-card-balance" buttonContent="Gift card balance"/>
                    <SwitchPageButton page="/(dead-end)/subscribe-and-save" buttonContent="Subscribe & Save"/>
                    <SwitchPageButton isLast page="/(dead-end)/shop-with-points" buttonContent="Shop with points"/>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Account Settings</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/(dead-end)/(account-settings)/your-payments" buttonContent="Your payments"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/membership-and-subscriptions" buttonContent="Membership and Subscriptions"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/your-addresses" buttonContent="Your addresses"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/connected-devices" buttonContent="Connected devices"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/incognito-browsing-history" buttonContent="Incognito Browsing history"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/ad-preferences" buttonContent="Ad preferences"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/digital-content-library" buttonContent="Digital content library"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/1-click-settings" buttonContent="1-click settings"/>
                    <SwitchPageButton page="/(dead-end)/(account-settings)/login-and-security" buttonContent="Login and security"/>
                    <SwitchPageButton isLast page="/(dead-end)/(account-settings)/advanced-settings" buttonContent="Advanced settings"/>
                </View>
            </View>
            <View style={accountStyles.container}>
                <Text style={accountStyles.titles}>Other</Text>
                <View style={accountStyles.section}>
                    <SwitchPageButton isFirst page="/(dead-end)/your-account" buttonContent="Your account"/>
                    <SwitchPageButton page="/(dead-end)/your-content" buttonContent="Your content"/>
                    <SwitchPageButton page="/(dead-end)/your-garage" buttonContent="Your garage"/>
                    <SwitchPageButton page="/(dead-end)/your-recommendations" buttonContent="Your recomendations"/>
                    <SwitchPageButton isLast page="/(dead-end)/your-interests" buttonContent="Your interests"/>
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
        paddingVertical: 10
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