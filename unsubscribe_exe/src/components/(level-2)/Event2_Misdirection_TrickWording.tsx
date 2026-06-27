import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface EventTwoProps {
    onFail: () => void;
    onSuccess: () => void;
}

const EventTwo_Misdirection = ({ onFail, onSuccess }: EventTwoProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.modalCard}>
                
                <View style={styles.iconContainer}>
                    <Ionicons name="warning" size={64} color="#FCD200" />
                </View>

                <Text style={styles.headline}>Security Warning</Text>
                
                <View style={styles.warningBox}>
                    <Text style={styles.warningText}>
                        Your Premium Agreement is strictly tied to your 1-Click settings and smart home devices. 
                        Are you sure you want to <Text style={styles.boldText}>abort</Text> the cancellation process to prevent device deregistration and connection failures?
                    </Text>
                </View>

                <TouchableOpacity style={styles.primaryGreenButton} onPress={onFail}>
                    <Ionicons name="shield-checkmark" size={20} color="#ffffff" style={styles.buttonIcon} />
                    <Text style={styles.primaryGreenButtonText}>Yes, abort</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.dangerRedButton} onPress={onSuccess}>
                    <Text style={styles.dangerRedButtonText}>No, continue cancellation</Text>
                </TouchableOpacity>

            </View>
        </View>
    );
};

export default EventTwo_Misdirection;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eaeded',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 18,
    },
    modalCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 24,
        width: '100%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 16,
    },
    headline: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#0f1111',
        textAlign: 'center',
        marginBottom: 16,
    },
    warningBox: {
        backgroundColor: '#fffbeb',
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#fcd200',
        marginBottom: 24,
    },
    warningText: {
        fontSize: 14,
        color: '#0f1111',
        textAlign: 'center',
        lineHeight: 22,
    },
    boldText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    primaryGreenButton: {
        backgroundColor: '#238031',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 14,
        borderRadius: 8,
        marginBottom: 16,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    buttonIcon: {
        marginRight: 8,
    },
    primaryGreenButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    dangerRedButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: '#cc0c39',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    dangerRedButtonText: {
        color: '#cc0c39',
        fontSize: 14,
        fontWeight: 'bold',
    }
});