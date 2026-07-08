import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface DefaultCancelViewProps {
    onStartCancel: () => void;
    onFail: () => void;
}

const DefaultCancelView = ({ onStartCancel, onFail }: DefaultCancelViewProps) => {

    // date formatting to show the actual next month
    const date = new Date();
    date.setMonth(date.getMonth() + 1);
    const month = date.toLocaleString('default', {month: 'long'});
    console.log(month)


    return (
        <View style={styles.container}>
            
            <View style={styles.header}>
                <Ionicons name="star" size={32} color="#fbbf24" />
                <Text style={styles.title}>Premium Membership</Text>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>ACTIVE</Text>
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Your Current Plan</Text>
                
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Next Billing Date:</Text>
                    <Text style={styles.detailValue}>{month} 15, 2026</Text>
                </View>
                
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Amount:</Text>
                    <Text style={styles.detailValue}>$14.99 / month</Text>
                </View>

                <View style={styles.divider} />

                <Text style={styles.benefitsTitle}>Included Benefits:</Text>
                <View style={styles.benefitItem}>
                    <Ionicons name="checkmark-circle" size={18} color="#22c55e" />
                    <Text style={styles.benefitText}>Ad-free browsing</Text>
                </View>
                <View style={styles.benefitItem}>
                    <Ionicons name="checkmark-circle" size={18} color="#22c55e" />
                    <Text style={styles.benefitText}>Unlimited 4K Downloads</Text>
                </View>
                <View style={styles.benefitItem}>
                    <Ionicons name="checkmark-circle" size={18} color="#22c55e" />
                    <Text style={styles.benefitText}>24/7 Priority Support</Text>
                </View>
            </View>

            <TouchableOpacity style={styles.primaryButton} onPress={onFail} activeOpacity={0.8}>
                <Text style={styles.primaryButtonText}>Keep Premium & Return</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={onStartCancel}>
                <Text style={styles.secondaryButtonText}>Cancel my subscription</Text>
            </TouchableOpacity>

        </View>
    );
};

export default DefaultCancelView;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f3f4f6',
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
        marginTop: 12,
        marginBottom: 8,
    },
    badge: {
        backgroundColor: '#dcfce7',
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 16,
    },
    badgeText: {
        color: '#166534',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 32,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 16,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    detailLabel: {
        fontSize: 14,
        color: '#6b7280',
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1f2937',
    },
    divider: {
        height: 1,
        backgroundColor: '#e5e7eb',
        marginVertical: 16,
    },
    benefitsTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 12,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    benefitText: {
        fontSize: 14,
        color: '#4b5563',
        marginLeft: 8,
    },
    primaryButton: {
        backgroundColor: '#3b82f6',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    primaryButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    secondaryButton: {
        paddingVertical: 12,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: '#6b7280',
        fontSize: 14,
        textDecorationLine: 'underline',
    }
});