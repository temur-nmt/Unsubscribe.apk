import { ScrollView, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const YourAddressesPage = () => {
    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Your Addresses</Text>
            </View>

            {/* Add New Address Button */}
            <View style={styles.section}>
                <TouchableOpacity style={styles.addAddressBox}>
                    <Ionicons name="add" size={32} color="#565959" />
                    <Text style={styles.addAddressText}>Add a new address</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.pickupLocationBtn}>
                    <Text style={styles.pickupLocationText}>Or find a pickup location near you</Text>
                    <Ionicons name="chevron-forward" size={16} color="#007185" />
                </TouchableOpacity>
            </View>

            {/* Default Address */}
            <View style={styles.section}>
                <View style={styles.addressCard}>
                    <View style={styles.defaultBadgeContainer}>
                        <Text style={styles.defaultBadgeText}>Default</Text>
                    </View>
                    
                    <Text style={styles.nameText}>Jane Schulze</Text>
                    <Text style={styles.addressLine}>Königstraße 42</Text>
                    <Text style={styles.addressLine}>Wohnung 3</Text>
                    <Text style={styles.addressLine}>Berlin, 10115</Text>
                    <Text style={styles.addressLine}>Germany</Text>
                    <Text style={styles.phoneText}>Phone number: +49 151 23456789</Text>

                    <TouchableOpacity style={styles.deliveryInstructionsBtn}>
                        <Text style={styles.deliveryInstructionsText}>Add delivery instructions</Text>
                    </TouchableOpacity>

                    <View style={styles.actionButtonsRow}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionButtonText}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionButtonText}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Secondary Address */}
            <View style={styles.section}>
                <View style={styles.addressCard}>
                    <Text style={styles.nameText}>Mohammad Mosaddegh</Text>
                    <Text style={styles.addressLine}>Alte Landstraße 17</Text>
                    <Text style={styles.addressLine}>München, Bavaria 80331</Text>
                    <Text style={styles.addressLine}>Germany</Text>
                    <Text style={styles.phoneText}>Phone number: +49 170 98765432</Text>

                    <TouchableOpacity style={styles.deliveryInstructionsBtn}>
                        <Text style={styles.deliveryInstructionsText}>Edit delivery instructions</Text>
                    </TouchableOpacity>

                    <View style={styles.actionButtonsRow}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionButtonText}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionButtonText}>Remove</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Text style={styles.actionButtonText}>Set as Default</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default YourAddressesPage;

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
        paddingVertical: 18,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    addAddressBox: {
        borderWidth: 1,
        borderColor: '#888C8C',
        borderStyle: 'dashed',
        borderRadius: 8,
        paddingVertical: 24,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f8f8',
        marginBottom: 12,
    },
    addAddressText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#565959',
        marginTop: 8,
    },
    pickupLocationBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pickupLocationText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '500',
        marginRight: 4,
    },
    addressCard: {
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 8,
        padding: 16,
        backgroundColor: '#ffffff',
    },
    defaultBadgeContainer: {
        alignSelf: 'flex-start',
        borderBottomWidth: 1,
        borderBottomColor: '#d5d9d9',
        paddingBottom: 8,
        marginBottom: 12,
        width: '100%',
    },
    defaultBadgeText: {
        color: '#565959',
        fontSize: 14,
        fontWeight: 'bold',
    },
    nameText: {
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
    phoneText: {
        fontSize: 14,
        color: '#565959',
        marginTop: 6,
        marginBottom: 12,
    },
    deliveryInstructionsBtn: {
        marginBottom: 16,
    },
    deliveryInstructionsText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '500',
    },
    actionButtonsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12, // Abstand zwischen den Buttons
        borderTopWidth: 1,
        borderTopColor: '#eaeded',
        paddingTop: 12,
    },
    actionButton: {
        marginRight: 8,
    },
    actionButtonText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: '500',
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});