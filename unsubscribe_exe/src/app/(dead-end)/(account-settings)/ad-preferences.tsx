import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Switch, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { router } from "expo-router";

const AdPreferencesPage = () => {
    const [interestBased, setInterestBased] = useState(true);
    const [crossDevice, setCrossDevice] = useState(true);
    const [partnerNetwork, setPartnerNetwork] = useState(true);

    const handleOptOut = () => {
        Alert.alert(
            "Opt-Out Request Received",
            "Your request to minimize partner network ads has been recorded. Please note this process may take up to 90 days to propagate across all global servers. This does not affect Premium Service billing.",
            [{ text: "Acknowledge", style: "default" }]
        );
    };

    // toggles the switches back
    useEffect(() => {
        setTimeout(() => setInterestBased(true),300);
    }, [interestBased])
    useEffect(() => {
        setTimeout(() => setCrossDevice(true),300);
    }, [crossDevice])
    useEffect(() => {
        setTimeout(() => setPartnerNetwork(true),300);
    }, [partnerNetwork])

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Ad Preferences</Text>
                <Text style={styles.pageSubTitle}>
                    We use your interactions to show you more relevant content. Disabling these features will not reduce the number of ads you see, they will just be less relevant to you.
                </Text>
            </View>

            <View style={styles.infoBanner}>
                <Ionicons name="information-circle" size={24} color="#007185" />
                <Text style={styles.infoText}>
                    Premium members cannot disable essential ecosystem advertisements.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Personalized Advertising</Text>
                
                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Interest-Based Ads</Text>
                        <Text style={styles.toggleSub}>Allow us to use your browsing and purchase history to tailor ad content.</Text>
                    </View>
                    <Switch 
                        value={interestBased} 
                        onValueChange={setInterestBased}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>

                <View style={styles.divider} />

                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Cross-Device Tracking</Text>
                        <Text style={styles.toggleSub}>Synchronize your ad profile across smart TVs, mobile apps, and web browsers.</Text>
                    </View>
                    <Switch 
                        value={crossDevice} 
                        onValueChange={setCrossDevice}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>
                
                <View style={styles.divider} />

                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Third-Party Partner Networks</Text>
                        <Text style={styles.toggleSub}>Share hashed profile data with our verified external advertising partners.</Text>
                    </View>
                    <Switch 
                        value={partnerNetwork} 
                        onValueChange={setPartnerNetwork}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Global Opt-Out</Text>
                <Text style={styles.descriptionText}>
                    You can request to minimize your participation in experimental advertising formats. This will not cancel your core services or subscriptions.
                </Text>

                <TouchableOpacity style={styles.optOutButton} onPress={handleOptOut}>
                    <Text style={styles.optOutButtonText}>Submit Opt-Out Request</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.legalSection}>
                <Text style={styles.legalText}>
                    For inquiries regarding data retention, please refer to your Service Agreement.
                </Text>
                <TouchableOpacity onPress={() => router.push('/(dead-end)/privacy-notice')}>
                    <Text style={styles.legalLink}>Privacy Notice</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default AdPreferencesPage;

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
    infoBanner: {
        backgroundColor: '#f0f8fc',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#d5d9d9',
        borderTopWidth: 1,
        borderTopColor: '#d5d9d9',
    },
    infoText: {
        fontSize: 14,
        color: '#0f1111',
        marginLeft: 12,
        flex: 1,
        fontWeight: '500',
        lineHeight: 20,
    },
    section: {
        backgroundColor: '#ffffff',
        paddingVertical: 18,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 16,
    },
    descriptionText: {
        fontSize: 14,
        color: '#565959',
        marginBottom: 16,
        lineHeight: 20,
    },
    toggleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    toggleTextContainer: {
        flex: 1,
        paddingRight: 16,
    },
    toggleTitle: {
        fontSize: 16,
        color: '#0f1111',
        fontWeight: '500',
        marginBottom: 4,
    },
    toggleSub: {
        fontSize: 14,
        color: '#565959',
        lineHeight: 18,
    },
    divider: {
        height: 1,
        backgroundColor: '#eaeded',
        marginVertical: 12,
    },
    optOutButton: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        backgroundColor: '#f8f8f8',
    },
    optOutButtonText: {
        color: '#0f1111',
        fontSize: 14,
        fontWeight: '500',
    },
    legalSection: {
        padding: 24,
        alignItems: 'center',
        backgroundColor: '#eaeded',
    },
    legalText: {
        fontSize: 12,
        color: '#565959',
        textAlign: 'center',
        marginBottom: 6,
    },
    legalLink: {
        color: '#007185',
        fontSize: 12,
        fontWeight: 'bold',
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});