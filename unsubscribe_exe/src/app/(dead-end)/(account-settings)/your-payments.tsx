import { ScrollView, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";


const YourPaymentsPage = () => {
    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Your Payments</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Cards & accounts</Text>
                
                <View style={styles.cardContainer}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="card" size={28} color="#1a1a1a" />
                        <View style={styles.cardDetails}>
                            <Text style={styles.cardName}>Visa ending in 4321</Text>
                            <Text style={styles.cardSub}>Expires 12/2028</Text>
                        </View>
                    </View>
                    <View style={styles.badgeContainer}>
                        <Text style={styles.defaultBadge}>Default</Text>
                    </View>
                    <View style={styles.actionRow}>
                        <TouchableOpacity><Text style={styles.actionText}>Edit</Text></TouchableOpacity>
                        <View style={styles.actionDivider} />
                        <TouchableOpacity><Text style={styles.actionText}>Remove</Text></TouchableOpacity>
                    </View>
                </View>

                <View style={[styles.cardContainer, styles.expiredCard]}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="card-outline" size={28} color="#767676" />
                        <View style={styles.cardDetails}>
                            <Text style={[styles.cardName, { color: '#767676' }]}>Mastercard ending in 9876</Text>
                            <Text style={styles.expiredText}>Expired 08/2022</Text>
                        </View>
                    </View>
                    <View style={styles.actionRow}>
                        <TouchableOpacity><Text style={styles.actionText}>Update</Text></TouchableOpacity>
                        <View style={styles.actionDivider} />
                        <TouchableOpacity><Text style={styles.actionText}>Remove</Text></TouchableOpacity>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Add a new payment method</Text>
                
                <TouchableOpacity style={styles.addButton}>
                    <Ionicons name="add-outline" size={24} color="#0f1111" />
                    <Text style={styles.addButtonText}>Add a credit or debit card</Text>
                    <Ionicons name="chevron-forward" size={20} color="#888" style={{ marginLeft: 'auto' }} />
                </TouchableOpacity>

                <View style={styles.divider} />

                <TouchableOpacity style={styles.addButton}>
                    <Ionicons name="business-outline" size={24} color="#0f1111" />
                    <Text style={styles.addButtonText}>Add a personal checking account</Text>
                    <Ionicons name="chevron-forward" size={20} color="#888" style={{ marginLeft: 'auto' }} />
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Settings</Text>
                <TouchableOpacity style={styles.settingsRow} onPress={() => router.push("/1-click-settings")}>
                    <View>
                        <Text style={styles.settingsTitle}>1-Click settings</Text>
                        <Text style={styles.settingsSub}>Manage your default purchase preferences</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#888" />
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
            
        </ScrollView>
    );
};

export default YourPaymentsPage;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
    scrollContent: {
        flexGrow: 1,
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#ffffff',
        paddingBottom: 40,
    },
    headerSection: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 16,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0f1111',
    },
    section: {
        backgroundColor: '#ffffff',
        paddingVertical: 18,
        paddingHorizontal: 18,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 16,
    },
    cardContainer: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        backgroundColor: '#ffffff',
    },
    expiredCard: {
        backgroundColor: '#f9f9f9',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    cardDetails: {
        marginLeft: 12,
    },
    cardName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0f1111',
    },
    cardSub: {
        fontSize: 14,
        color: '#565959',
        marginTop: 2,
    },
    expiredText: {
        fontSize: 14,
        color: '#cc0c39',
        marginTop: 2,
        fontWeight: '500',
    },
    badgeContainer: {
        position: 'absolute',
        top: 16,
        right: 16,
    },
    defaultBadge: {
        color: '#007600',
        fontSize: 12,
        fontWeight: 'bold',
    },
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    actionText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '500',
    },
    actionDivider: {
        width: 1,
        height: 14,
        backgroundColor: '#d5d9d9',
        marginHorizontal: 12,
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    addButtonText: {
        fontSize: 16,
        color: '#0f1111',
        marginLeft: 12,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#eaeded',
        marginVertical: 4,
    },
    settingsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    settingsTitle: {
        fontSize: 16,
        color: '#0f1111',
        fontWeight: '500',
    },
    settingsSub: {
        fontSize: 14,
        color: '#565959',
        marginTop: 4,
    }
});