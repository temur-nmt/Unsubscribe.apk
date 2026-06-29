import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Switch, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { router } from "expo-router";

const OneClickSettingsPage = () => {
    const [isOneClickEnabled, setIsOneClickEnabled] = useState(true);

    const handleToggle = (value: boolean) => {
        if (!value) {
            Alert.alert(
                "Disable 1-Click Purchasing?",
                "Turning off 1-Click means you will have to manually confirm your payment details, shipping address, and review your order every single time you make a purchase. You will lose access to instant flash sales.",
                [
                    { text: "Keep 1-Click Enabled", style: "default", onPress: () => setIsOneClickEnabled(true) },
                    { text: "Disable", style: "destructive", onPress: () => setIsOneClickEnabled(false) }
                ]
            );
        } else {
            setIsOneClickEnabled(true);
        }
    };

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>1-Click Settings</Text>
                <Text style={styles.pageSubTitle}>
                    Manage your default payment and shipping preferences for instant purchasing across all your connected devices.
                </Text>
            </View>

            <View style={styles.statusBanner}>
                <View style={styles.statusTextContainer}>
                    <Text style={styles.statusTitle}>1-Click is currently {isOneClickEnabled ? "ON" : "OFF"}</Text>
                    <Text style={styles.statusSub}>
                        {isOneClickEnabled ? "You can skip the shopping cart and checkout instantly." : "You are missing out on instant checkout speeds."}
                    </Text>
                </View>
                <Switch 
                    value={isOneClickEnabled} 
                    onValueChange={handleToggle}
                    trackColor={{ false: "#d5d9d9", true: "#008296" }}
                    thumbColor="#ffffff"
                />
            </View>

            <View style={[styles.section, !isOneClickEnabled && styles.disabledSection]}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Default Payment Method</Text>
                    <TouchableOpacity>
                        <Text style={styles.actionText}>Change</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.cardBox}>
                    <View style={styles.cardIconBox}>
                        <Ionicons name="card" size={28} color="#0f1111" />
                    </View>
                    <View style={styles.cardDetails}>
                        <Text style={styles.cardTitle}>Visa ending in 4321</Text>
                        <Text style={styles.cardSub}>Global Trust Bank</Text>
                        <Text style={styles.cardName}>Jane Schulze</Text>
                    </View>
                </View>
            </View>

            <View style={[styles.section, !isOneClickEnabled && styles.disabledSection]}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Default Delivery Address</Text>
                    <TouchableOpacity>
                        <Text style={styles.actionText}>Change</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.addressBox}>
                    <Text style={styles.addressName}>Jane Schulze</Text>
                    <Text style={styles.addressLine}>Königstraße 42</Text>
                    <Text style={styles.addressLine}>Wohnung 3</Text>
                    <Text style={styles.addressLine}>Berlin, 10115</Text>
                    <Text style={styles.addressLine}>Germany</Text>
                </View>

                <TouchableOpacity style={styles.deliveryInstructionsBtn}>
                    <Text style={styles.deliveryInstructionsText}>Add delivery instructions</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.helpSection}>
                <Text style={styles.helpText}>
                    1-Click preferences do not apply to digital subscriptions. To modify recurring digital payments, check your service agreements.
                </Text>
                <TouchableOpacity onPress={() => router.push('/(dead-end)/your-payments')}>
                    <Text style={styles.helpLink}>Manage Subscription Payments</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default OneClickSettingsPage;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
    scrollContent: {
        flexGrow: 1,
    },
    headerSection: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 16,
        marginBottom: 2,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 8,
    },
    pageSubTitle: {
        fontSize: 14,
        color: '#565959',
        lineHeight: 20,
    },
    statusBanner: {
        backgroundColor: '#ffffff',
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    statusTextContainer: {
        flex: 1,
        paddingRight: 16,
    },
    statusTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    statusSub: {
        fontSize: 14,
        color: '#565959',
        lineHeight: 20,
    },
    section: {
        backgroundColor: '#ffffff',
        paddingVertical: 18,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    disabledSection: {
        opacity: 0.5,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f1111',
    },
    actionText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '600',
    },
    cardBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        padding: 16,
        backgroundColor: '#f8f8f8',
    },
    cardIconBox: {
        marginRight: 16,
        marginTop: 2,
    },
    cardDetails: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    cardSub: {
        fontSize: 14,
        color: '#565959',
        marginBottom: 4,
    },
    cardName: {
        fontSize: 14,
        color: '#0f1111',
        fontWeight: '500',
    },
    addressBox: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        padding: 16,
        backgroundColor: '#f8f8f8',
        marginBottom: 12,
    },
    addressName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    addressLine: {
        fontSize: 14,
        color: '#0f1111',
        marginBottom: 2,
    },
    deliveryInstructionsBtn: {
        marginTop: 4,
    },
    deliveryInstructionsText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '500',
    },
    helpSection: {
        padding: 24,
        alignItems: 'center',
        backgroundColor: '#eaeded',
    },
    helpText: {
        fontSize: 12,
        color: '#565959',
        textAlign: 'center',
        marginBottom: 8,
        lineHeight: 18,
    },
    helpLink: {
        color: '#007185',
        fontSize: 12,
        fontWeight: 'bold',
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});