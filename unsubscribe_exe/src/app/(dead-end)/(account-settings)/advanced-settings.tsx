import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Switch, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { router } from "expo-router";

const AdvancedSettingsPage = () => {
    // Ein paar sinnlose, hochtechnisch klingende Toggles
    const [devMode, setDevMode] = useState(false);
    const [telemetry, setTelemetry] = useState(true);
    const [betaFeatures, setBetaFeatures] = useState(false);

    // Das fiese Danger-Zone-Popup
    const handleDeactivate = () => {
        Alert.alert(
            "Deactivate Services",
            "This action will revoke all third-party OAuth tokens and reset your personalized API limits. This will NOT cancel your Premium Service Agreement. Continue?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Revoke Tokens", style: "destructive" }
            ]
        );
    };

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Advanced Settings</Text>
                <Text style={styles.pageSubTitle}>
                    Warning: Modifying these settings may affect app performance and integration with connected smart home devices.
                </Text>
            </View>

            {/* Section 1: Developer & Diagnostics (Pure Ablenkung) */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Diagnostics & Telemetry</Text>
                
                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Share Usage Telemetry</Text>
                        <Text style={styles.toggleSub}>Send anonymous crash reports and UI interaction logs.</Text>
                    </View>
                    <Switch 
                        value={telemetry} 
                        onValueChange={setTelemetry}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>
                <View style={styles.divider} />
                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Experimental Features</Text>
                        <Text style={styles.toggleSub}>Opt-in to beta UI changes (May cause instability).</Text>
                    </View>
                    <Switch 
                        value={betaFeatures} 
                        onValueChange={setBetaFeatures}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>

                <TouchableOpacity style={styles.textLinkButton}>
                    <Text style={styles.textLink}>Export Diagnostic Log (.zip)</Text>
                </TouchableOpacity>
            </View>

            {/* Section 2: Storage & Cache */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Local Storage</Text>
                
                <View style={styles.storageInfoRow}>
                    <Ionicons name="server-outline" size={24} color="#565959" />
                    <View style={styles.storageTextContainer}>
                        <Text style={styles.storageTitle}>App Cache & Offline Media</Text>
                        <Text style={styles.storageSub}>1.84 GB currently used on this device</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.outlineButton}>
                    <Text style={styles.outlineButtonText}>Clear Local Cache</Text>
                </TouchableOpacity>
            </View>

            {/* Section 3: Developer Options */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Developer</Text>
                
                <View style={styles.toggleRow}>
                    <View style={styles.toggleTextContainer}>
                        <Text style={styles.toggleTitle}>Enable Developer Mode</Text>
                        <Text style={styles.toggleSub}>Unlock API bridging and local host debugging.</Text>
                    </View>
                    <Switch 
                        value={devMode} 
                        onValueChange={setDevMode}
                        trackColor={{ false: "#d5d9d9", true: "#008296" }}
                        thumbColor="#ffffff"
                    />
                </View>
            </View>

            {/* Section 4: The Fake Danger Zone (Der Köder!) */}
            <View style={styles.dangerZoneContainer}>
                <Text style={styles.dangerZoneTitle}>Danger Zone</Text>
                
                <View style={styles.dangerBox}>
                    <View style={styles.dangerRow}>
                        <View style={styles.dangerTextContainer}>
                            <Text style={styles.dangerItemTitle}>Deactivate Background Services</Text>
                            <Text style={styles.dangerItemSub}>Revoke all active API tokens and external connections.</Text>
                        </View>
                        <TouchableOpacity style={styles.dangerButton} onPress={handleDeactivate}>
                            <Text style={styles.dangerButtonText}>Deactivate</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.dangerDivider} />

                    <View style={styles.dangerRow}>
                        <View style={styles.dangerTextContainer}>
                            <Text style={styles.dangerItemTitle}>Delete Local Account Data</Text>
                            <Text style={styles.dangerItemSub}>Removes cached profiles from this specific device only.</Text>
                        </View>
                        {/* Auch das führt nur zurück ins Nichts oder leert angeblich den Cache */}
                        <TouchableOpacity style={styles.dangerButton} onPress={() => Alert.alert("Success", "Local device cache cleared.")}>
                            <Text style={styles.dangerButtonText}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Fake Link zum Service Agreement, der wie ein rechtlicher Hinweis aussieht */}
            <View style={styles.legalSection}>
                <Text style={styles.legalText}>
                    Changing advanced parameters is subject to our core Service Agreement.
                </Text>
                <TouchableOpacity onPress={() => router.push('/(dead-end)/data-services')}>
                    <Text style={styles.legalLink}>Read Full Agreement</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default AdvancedSettingsPage;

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
        marginBottom: 6,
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
    textLinkButton: {
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#eaeded',
    },
    textLink: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '500',
    },
    storageInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    storageTextContainer: {
        marginLeft: 16,
        flex: 1,
    },
    storageTitle: {
        fontSize: 16,
        color: '#0f1111',
        fontWeight: '500',
    },
    storageSub: {
        fontSize: 14,
        color: '#565959',
        marginTop: 2,
    },
    outlineButton: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        paddingVertical: 10,
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    outlineButtonText: {
        color: '#0f1111',
        fontSize: 14,
        fontWeight: '500',
    },
    // DANGER ZONE STYLES
    dangerZoneContainer: {
        paddingHorizontal: 18,
        paddingVertical: 24,
    },
    dangerZoneTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#cc0c39', // Scary red
        marginBottom: 12,
    },
    dangerBox: {
        borderWidth: 1,
        borderColor: '#ffb3c6', // Light red border
        borderRadius: 8,
        backgroundColor: '#fff5f7', // Very faint red background
    },
    dangerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    dangerTextContainer: {
        flex: 1,
        paddingRight: 16,
    },
    dangerItemTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    dangerItemSub: {
        fontSize: 12,
        color: '#565959',
    },
    dangerButton: {
        backgroundColor: '#f8f8f8',
        borderWidth: 1,
        borderColor: '#d5d9d9',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    dangerButtonText: {
        color: '#cc0c39', // Red text for danger button
        fontWeight: 'bold',
        fontSize: 14,
    },
    dangerDivider: {
        height: 1,
        backgroundColor: '#ffb3c6',
    },
    legalSection: {
        padding: 18,
        alignItems: 'center',
    },
    legalText: {
        fontSize: 12,
        color: '#565959',
        textAlign: 'center',
        marginBottom: 4,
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