import { ScrollView, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Device from 'expo-device';

const ConnectedDevicesPage = () => {

    // user specific software data
    const currentOS = Device.osName || "Unknown OS";
    const osVersion = Device.osVersion || "1.0";
    const isRealDevice = Device.isDevice;
    const currentDeviceName = isRealDevice ? Device.modelName : "Google Pixel 9 (Emulator)";

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Connected Devices</Text>
                <Text style={styles.pageSubTitle}>
                    Manage the devices registered to your account for digital content, shopping, and Premium benefits.
                </Text>
            </View>

            <View style={styles.limitBanner}>
                <Ionicons name="information-circle" size={20} color="#007185" />
                <Text style={styles.limitText}>
                    You have registered 3 of 5 allowed devices for offline Premium media.
                </Text>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Current Device App</Text>
                </View>

                <View style={styles.deviceCard}>
                    <View style={styles.deviceIconContainer}>
                        <Ionicons 
                            name={currentOS === 'iOS' ? "logo-apple" : "logo-android"} 
                            size={32} 
                            color="#0f1111" 
                        />
                    </View>
                    <View style={styles.deviceInfo}>
                        <Text style={styles.deviceName}>{currentDeviceName}</Text>
                        <View style={styles.statusRow}>
                            <View style={styles.onlineDot} />
                            <Text style={styles.deviceStatus}>Online • This device</Text>
                        </View>
                        <Text style={styles.deviceMeta}>OS: {currentOS} {osVersion}</Text>
                        <Text style={styles.deviceMeta}>App Version: 24.18.0</Text>
                        
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionButtonText}>Deregister</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Smart TVs & Streaming Players</Text>
                </View>

                <View style={styles.deviceCard}>
                    <View style={styles.deviceIconContainer}>
                        <Ionicons name="tv-outline" size={32} color="#0f1111" />
                    </View>
                    <View style={styles.deviceInfo}>
                        <Text style={styles.deviceName}>Living Room OLED</Text>
                        <View style={styles.statusRow}>
                            <View style={[styles.onlineDot, { backgroundColor: '#767676' }]} />
                            <Text style={[styles.deviceStatus, { color: '#767676' }]}>Offline</Text>
                        </View>
                        <Text style={styles.deviceMeta}>Last synced: 2 days ago</Text>
                        
                        <View style={styles.buttonRow}>
                            <TouchableOpacity style={styles.actionButton}>
                                <Text style={styles.actionButtonText}>Deregister</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionButtonSecondary}>
                                <Text style={styles.actionButtonTextSecondary}>Manage Content</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Smart Speakers & Audio</Text>
                </View>

                <View style={[styles.deviceCard, { borderBottomWidth: 0 }]}>
                    <View style={styles.deviceIconContainer}>
                        <Ionicons name="radio-outline" size={32} color="#0f1111" />
                    </View>
                    <View style={styles.deviceInfo}>
                        <Text style={styles.deviceName}>Kitchen Echo Dot</Text>
                        <View style={styles.statusRow}>
                            <View style={styles.onlineDot} />
                            <Text style={styles.deviceStatus}>Online</Text>
                        </View>
                        <Text style={styles.deviceMeta}>Registered on: Mar 05, 2023</Text>
                        
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionButtonText}>Deregister</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <View style={styles.helpSection}>
                <Text style={styles.helpTitle}>Device Troubleshooting</Text>
                <TouchableOpacity 
                    style={styles.helpLinkContainer}
                    onPress={() => router.push('/(dead-end)/content-library')}
                >
                    <Text style={styles.helpLinkText}>How to clear media from a deregistered device</Text>
                    <Ionicons name="chevron-forward" size={16} color="#565959" />
                </TouchableOpacity>
                <View style={styles.divider} />
                <TouchableOpacity 
                    style={styles.helpLinkContainer}
                    onPress={() => router.push('/(dead-end)/manage-login')}
                >
                    <Text style={styles.helpLinkText}>Sign out of all devices</Text>
                    <Ionicons name="chevron-forward" size={16} color="#565959" />
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default ConnectedDevicesPage;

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
    limitBanner: {
        backgroundColor: '#f0f8fc',
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#d5d9d9',
        borderTopWidth: 1,
        borderTopColor: '#d5d9d9',
    },
    limitText: {
        fontSize: 14,
        color: '#0f1111',
        marginLeft: 10,
        flex: 1,
    },
    section: {
        backgroundColor: '#ffffff',
        paddingVertical: 16,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    sectionHeader: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f1111',
    },
    deviceCard: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#eaeded',
        paddingBottom: 16,
        marginBottom: 16,
    },
    deviceIconContainer: {
        width: 60,
        height: 60,
        backgroundColor: '#f7f7f7',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    deviceInfo: {
        marginLeft: 16,
        flex: 1,
    },
    deviceName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    onlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#007600',
        marginRight: 6,
    },
    deviceStatus: {
        fontSize: 14,
        color: '#007600',
        fontWeight: '500',
    },
    deviceMeta: {
        fontSize: 12,
        color: '#565959',
        marginBottom: 2,
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 12,
        gap: 12,
    },
    actionButton: {
        marginTop: 12,
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#ffffff',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    actionButtonText: {
        color: '#0f1111',
        fontSize: 14,
        fontWeight: '500',
    },
    actionButtonSecondary: {
        marginTop: 12,
        alignSelf: 'flex-start',
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    actionButtonTextSecondary: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '500',
    },
    helpSection: {
        backgroundColor: '#ffffff',
        paddingVertical: 18,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    helpTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 12,
    },
    helpLinkContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    helpLinkText: {
        fontSize: 14,
        color: '#0f1111',
    },
    divider: {
        height: 1,
        backgroundColor: '#eaeded',
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});