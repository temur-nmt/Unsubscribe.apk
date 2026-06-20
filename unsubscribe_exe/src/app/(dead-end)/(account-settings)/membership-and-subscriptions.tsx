import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const MembershipsPage = () => {
    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Memberships & Subscriptions</Text>
            </View>

            <View style={styles.savingsHero}>
                <Ionicons name="gift" size={32} color="#fff" />
                <View style={styles.heroTextContainer}>
                    <Text style={styles.heroTitle}>You've saved €142.50 this year!</Text>
                    <Text style={styles.heroSub}>Your Premium benefits are fully active.</Text>
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Active Subscriptions</Text>
                    <Text style={styles.itemCount}>1 item</Text>
                </View>
                
                <View style={styles.subscriptionCard}>
                    <View style={styles.cardHeaderRow}>
                        <View style={styles.imagePlaceholder}>
                            <Ionicons name="star" size={24} color="#FCD200" />
                        </View>
                        <View style={styles.cardMainInfo}>
                            <Text style={styles.subName}>Premium Service Plus (Annual)</Text>
                            <Text style={styles.subStatus}>
                                <Ionicons name="checkmark-circle" size={14} color="#007600" /> Active
                            </Text>
                        </View>
                    </View>

                    <View style={styles.detailGrid}>
                        <View style={styles.detailColumn}>
                            <Text style={styles.detailLabel}>Renewal Date</Text>
                            <Text style={styles.detailValue}>Nov 14, 2026</Text>
                        </View>
                        <View style={styles.detailColumn}>
                            <Text style={styles.detailLabel}>Price</Text>
                            <Text style={styles.detailValue}>€89.00 / year</Text>
                        </View>
                    </View>

                    <View style={styles.detailGrid}>
                        <View style={styles.detailColumn}>
                            <Text style={styles.detailLabel}>Payment Method</Text>
                            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                <Ionicons name="card" size={14} color="#565959" style={{marginRight: 4}} />
                                <Text style={styles.detailValue}>Visa **4321</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.actionButtonsContainer}>
                        <TouchableOpacity 
                            style={styles.primaryButton}
                            onPress={() => router.push('/(dead-end)/upgrade-plan')}
                        >
                            <Text style={styles.primaryButtonText}>Upgrade to Family Plan</Text>
                        </TouchableOpacity>

                        <View style={styles.secondaryActionsRow}>
                            <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/(dead-end)/change-payment')}>
                                <Text style={styles.secondaryButtonText}>Change Payment</Text>
                            </TouchableOpacity>
                            <View style={{width: 10}} />
                            <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/(dead-end)/billing-history')}>
                                <Text style={styles.secondaryButtonText}>View Invoices</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.helpLink} onPress={() => router.push('/(dead-end)/membership-faq')}>
                        <Text style={styles.helpLinkText}>Looking for something else? Visit Membership FAQ</Text>
                        <Ionicons name="open-outline" size={14} color="#007185" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Canceled and Expired</Text>
                    <Text style={styles.itemCount}>2 items</Text>
                </View>
                
                <View style={[styles.subscriptionCard, styles.inactiveCard]}>
                    <View style={styles.cardHeaderRow}>
                        <View style={[styles.imagePlaceholder, {backgroundColor: '#e5e7eb'}]}>
                            <Ionicons name="book-outline" size={24} color="#888" />
                        </View>
                        <View style={styles.cardMainInfo}>
                            <Text style={styles.subName}>Digital Magazine Monthly</Text>
                            <Text style={[styles.subStatus, {color: '#767676'}]}>Expired on May 12, 2024</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.renewButton} onPress={() => router.push('/(dead-end)/renew')}>
                        <Text style={styles.renewButtonText}>Renew Subscription</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.troubleshootingSection}>
                <Text style={styles.troubleshootingTitle}>Need help managing your agreement?</Text>
                <Text style={styles.troubleshootingText}>
                    Modifying core agreements or partner data sharing requires accessing your Service Agreement preferences. 
                    This cannot be done from the Membership page.
                </Text>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default MembershipsPage;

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
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0f1111',
    },
    savingsHero: {
        backgroundColor: '#232f3e', // Amazon Dark Blue
        flexDirection: 'row',
        padding: 16,
        alignItems: 'center',
        marginBottom: 6,
    },
    heroTextContainer: {
        marginLeft: 16,
        flex: 1,
    },
    heroTitle: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    heroSub: {
        color: '#d5d9d9',
        fontSize: 14,
        marginTop: 4,
    },
    section: {
        backgroundColor: '#ffffff',
        paddingVertical: 18,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f1111',
    },
    itemCount: {
        fontSize: 14,
        color: '#565959',
    },
    subscriptionCard: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        padding: 16,
    },
    inactiveCard: {
        backgroundColor: '#f9f9f9',
        borderColor: '#e5e7eb',
    },
    cardHeaderRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    imagePlaceholder: {
        width: 50,
        height: 50,
        backgroundColor: '#f3f4f6',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    cardMainInfo: {
        marginLeft: 12,
        flex: 1,
        justifyContent: 'center',
    },
    subName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
    },
    subStatus: {
        fontSize: 14,
        color: '#007600',
        fontWeight: '600',
        marginTop: 4,
    },
    detailGrid: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    detailColumn: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 12,
        color: '#565959',
        marginBottom: 2,
    },
    detailValue: {
        fontSize: 14,
        color: '#0f1111',
        fontWeight: '500',
    },
    actionButtonsContainer: {
        marginTop: 16,
        borderTopWidth: 1,
        borderColor: '#e5e7eb',
        paddingTop: 16,
    },
    primaryButton: {
        backgroundColor: '#007185',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#007185',
    },
    primaryButtonText: {
        color: '#ffff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    secondaryActionsRow: {
        flexDirection: 'row',
    },
    secondaryButton: {
        flex: 1,
        backgroundColor: '#ffffff',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#d5d9d9',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    secondaryButtonText: {
        color: '#0f1111',
        fontWeight: '500',
        fontSize: 14,
    },
    helpLink: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
    },
    helpLinkText: {
        color: '#007185',
        fontSize: 12,
        marginRight: 4,
    },
    renewButton: {
        marginTop: 12,
        paddingVertical: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        backgroundColor: '#ffffff',
    },
    renewButtonText: {
        color: '#0f1111',
        fontWeight: '500',
        fontSize: 14,
    },
    troubleshootingSection: {
        padding: 18,
        backgroundColor: '#eaeded',
    },
    troubleshootingTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#565959',
        marginBottom: 4,
    },
    troubleshootingText: {
        fontSize: 12,
        color: '#565959',
        lineHeight: 18,
        textAlign: "justify"
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});