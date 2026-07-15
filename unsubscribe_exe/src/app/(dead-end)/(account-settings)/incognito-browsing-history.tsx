import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Switch, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { router } from "expo-router";

const BrowsingHistoryPage = () => {
    const [isTrackingEnabled, setIsTrackingEnabled] = useState(true);
    const [isAdsEnabled, setIsAdsEnabled] = useState(true);

    const handleClearHistory = () => {
        Alert.alert(
            "Clear History",
            "Clearing your incognito history will reset your personalized recommendations. Are you sure you want to proceed?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Clear", 
                    style: "destructive",
                    onPress: () => Alert.alert("Error", "Could not connect to tracking server. Please try again later.") // Das ultimative Troll-Popup
                }
            ]
        );
    };

    // toggles switches back to true
    useEffect(() => {
        setTimeout(() => setIsTrackingEnabled(true), 300);
    }, [isTrackingEnabled])

    useEffect(() => {
        setTimeout(() => setIsAdsEnabled(true), 300);
    }, [isAdsEnabled])

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Incognito Browsing History</Text>
                <Text style={styles.pageSubTitle}>
                    Manage the data collected during your private or incognito browsing sessions across connected devices.
                </Text>
            </View>

            <View style={styles.warningBanner}>
                <Ionicons name="warning" size={24} color="#cc0c39" />
                <Text style={styles.warningText}>
                    Incognito mode does not hide your activity from your Premium service provider. We use this data to enhance your experience.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Data Collection Preferences</Text>
                
                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Track Incognito Sessions</Text>
                        <Text style={styles.toggleSub}>Allow background syncing of private tabs.</Text>
                    </View>
                    <Switch 
                        value={isTrackingEnabled} 
                        onValueChange={(val) => setIsTrackingEnabled(val)}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>

                <View style={styles.divider} />

                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Personalized Incognito Ads</Text>
                        <Text style={styles.toggleSub}>Use private search queries for targeted offers.</Text>
                    </View>
                    <Switch 
                        value={isAdsEnabled} 
                        onValueChange={(val) => setIsAdsEnabled(val)}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Private Activity</Text>
                    <TouchableOpacity onPress={handleClearHistory}>
                        <Text style={styles.clearText}>Clear All</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.historyItem}>
                    <Ionicons name="search-outline" size={20} color="#565959" />
                    <View style={styles.historyTextContainer}>
                        <Text style={styles.historyTitle}>"how to cancel premium subscription easily"</Text>
                        <Text style={styles.historyTime}>Today, 10:38 AM • Mobile Safari (Private)</Text>
                    </View>
                </View>

                <View style={styles.historyItem}>
                    <Ionicons name="eye-off-outline" size={20} color="#565959" />
                    <View style={styles.historyTextContainer}>
                        <Text style={styles.historyTitle}>Viewed: Alternatives to Premium Service</Text>
                        <Text style={styles.historyTime}>Yesterday, 09:15 PM • Desktop Chrome (Incognito)</Text>
                    </View>
                </View>

                <View style={styles.historyItem}>
                    <Ionicons name="search-outline" size={20} color="#565959" />
                    <View style={styles.historyTextContainer}>
                        <Text style={styles.historyTitle}>"why is it so hard to delete my account"</Text>
                        <Text style={styles.historyTime}>Oct 12, 11:42 PM • Mobile App</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.loadMoreButton}>
                    <Text style={styles.loadMoreText}>View Older History</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.helpSection}>
                <Text style={styles.helpText}>
                    To completely stop all data collection, you must modify your core Service Agreement. 
                </Text>
                <TouchableOpacity onPress={() => router.push('/(dead-end)/data-services')}>
                    <Text style={styles.fakeLink}>Manage Data Services</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default BrowsingHistoryPage;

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
    warningBanner: {
        backgroundColor: '#fdf2f4',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#d5d9d9',
        borderTopWidth: 1,
        borderTopColor: '#d5d9d9',
    },
    warningText: {
        fontSize: 14,
        color: '#cc0c39', // Amazon red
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
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    clearText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '600',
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
    },
    divider: {
        height: 1,
        backgroundColor: '#eaeded',
        marginVertical: 12,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    historyTextContainer: {
        marginLeft: 12,
        flex: 1,
    },
    historyTitle: {
        fontSize: 14,
        color: '#0f1111',
        fontWeight: '500',
        marginBottom: 4,
    },
    historyTime: {
        fontSize: 12,
        color: '#565959',
    },
    loadMoreButton: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    loadMoreText: {
        color: '#0f1111',
        fontSize: 14,
        fontWeight: '500',
    },
    helpSection: {
        backgroundColor: '#f7f7f7',
        padding: 18,
        alignItems: 'center',
    },
    helpText: {
        fontSize: 14,
        color: '#565959',
        textAlign: 'center',
        marginBottom: 8,
    },
    fakeLink: {
        color: '#007185',
        fontSize: 14,
        fontWeight: 'bold',
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});