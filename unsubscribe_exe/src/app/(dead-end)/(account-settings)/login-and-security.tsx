import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const LoginAndSecurityPage = () => {
    const handleCloseAccount = () => {
        Alert.alert(
            "Account Closure Blocked",
            "We cannot process your account closure request at this time. You have an active Premium Service Agreement. Please manage your agreements before attempting to close your account.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "View Agreements", style: "default", onPress: () => router.push('/(dead-end)/membership-and-subscriptions') }
            ]
        );
    };

    const handleEditField = (field: string) => {
        Alert.alert(
            "Security Verification Required",
            `To edit your ${field}, please verify your identity using your registered authenticator app or wait 24 hours for a secure link.`,
            [{ text: "OK", style: "default" }]
        );
    };

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Login & Security</Text>
            </View>

            <View style={styles.section}>
                <View style={styles.itemRow}>
                    <View style={styles.itemContent}>
                        <Text style={styles.itemLabel}>Name</Text>
                        <Text style={styles.itemValue}>Jane Schulze</Text>
                    </View>
                    <TouchableOpacity style={styles.editButton} onPress={() => handleEditField('Name')}>
                        <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <View style={styles.itemRow}>
                    <View style={styles.itemContent}>
                        <Text style={styles.itemLabel}>Email</Text>
                        <Text style={styles.itemValue}>jane.schulze@gmail.com</Text>
                    </View>
                    <TouchableOpacity style={styles.editButton} onPress={() => handleEditField('Email')}>
                        <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <View style={styles.itemRow}>
                    <View style={styles.itemContent}>
                        <Text style={styles.itemLabel}>Primary Mobile Number</Text>
                        <Text style={styles.itemValue}>+49 *** *** 89</Text>
                    </View>
                    <TouchableOpacity style={styles.editButton} onPress={() => handleEditField('Mobile Number')}>
                        <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <View style={styles.itemRow}>
                    <View style={styles.itemContent}>
                        <Text style={styles.itemLabel}>Password</Text>
                        <Text style={styles.itemValue}>********</Text>
                    </View>
                    <TouchableOpacity style={styles.editButton} onPress={() => handleEditField('Password')}>
                        <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Advanced Security</Text>

                <View style={styles.advancedRow}>
                    <View style={styles.iconBox}>
                        <Ionicons name="key-outline" size={24} color="#0f1111" />
                    </View>
                    <View style={styles.advancedContent}>
                        <Text style={styles.advancedTitle}>Passkeys</Text>
                        <Text style={styles.advancedSub}>Sign in with your face, fingerprint, or device PIN.</Text>
                    </View>
                    <TouchableOpacity style={styles.setupButton}>
                        <Text style={styles.setupButtonText}>Setup</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <View style={styles.advancedRow}>
                    <View style={styles.iconBox}>
                        <Ionicons name="phone-portrait-outline" size={24} color="#0f1111" />
                    </View>
                    <View style={styles.advancedContent}>
                        <Text style={styles.advancedTitle}>2-Step Verification</Text>
                        <Text style={styles.advancedSub}>Require a code or prompt when signing in.</Text>
                    </View>
                    <View style={styles.statusBadge}>
                        <Text style={styles.statusBadgeText}>Turned On</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.advancedRow}>
                    <View style={styles.iconBox}>
                        <Ionicons name="shield-checkmark-outline" size={24} color="#0f1111" />
                    </View>
                    <View style={styles.advancedContent}>
                        <Text style={styles.advancedTitle}>Compromised Account?</Text>
                        <Text style={styles.advancedSub}>Take steps to secure your account immediately.</Text>
                    </View>
                    <TouchableOpacity style={styles.actionLink}>
                        <Ionicons name="chevron-forward" size={20} color="#565959" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.dangerSection}>
                <Text style={styles.dangerTitle}>Account Data & Closure</Text>
                <Text style={styles.dangerDesc}>
                    Permanently close your account and delete your data. This action is irreversible and will remove all your purchase history, digital content, and saved preferences.
                </Text>
                
                <TouchableOpacity style={styles.dangerButton} onPress={handleCloseAccount}>
                    <Text style={styles.dangerButtonText}>Close Your Account</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default LoginAndSecurityPage;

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
    },
    section: {
        backgroundColor: '#ffffff',
        paddingVertical: 8,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 16,
        marginTop: 10,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    itemContent: {
        flex: 1,
        paddingRight: 16,
    },
    itemLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    itemValue: {
        fontSize: 14,
        color: '#565959',
    },
    editButton: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#f8f8f8',
    },
    editButtonText: {
        fontSize: 14,
        color: '#0f1111',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#eaeded',
    },
    advancedRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
    },
    iconBox: {
        marginRight: 16,
    },
    advancedContent: {
        flex: 1,
        paddingRight: 12,
    },
    advancedTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    advancedSub: {
        fontSize: 12,
        color: '#565959',
        lineHeight: 18,
    },
    setupButton: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 12,
        backgroundColor: '#ffffff',
    },
    setupButtonText: {
        fontSize: 12,
        color: '#0f1111',
        fontWeight: '500',
    },
    statusBadge: {
        backgroundColor: '#e6f4ea',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 4,
    },
    statusBadgeText: {
        color: '#007600',
        fontSize: 12,
        fontWeight: 'bold',
    },
    actionLink: {
        padding: 4,
    },
    dangerSection: {
        paddingVertical: 24,
        paddingHorizontal: 18,
        backgroundColor: '#ffffff',
        borderTopWidth: 1,
        borderTopColor: '#eaeded',
    },
    dangerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 8,
    },
    dangerDesc: {
        fontSize: 14,
        color: '#565959',
        lineHeight: 20,
        marginBottom: 16,
    },
    dangerButton: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    dangerButtonText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '600',
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});