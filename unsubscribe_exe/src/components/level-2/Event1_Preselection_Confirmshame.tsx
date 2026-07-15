import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

interface EventOneProps {
    onFail: () => void;
    onSuccess: () => void;
}

const EventOne_Preselection = ({ onFail, onSuccess }: EventOneProps) => {
    const [isPaused, setIsPaused] = useState(true);

    // fail the user if he accepts
    const handleAcceptClick = () => {
        onFail();
    };

    return (
        <View style={styles.container}>
            <View style={styles.modalCard}>
                
                <View style={styles.iconContainer}>
                    <Ionicons name="heart-dislike-outline" size={64} color="#cc0c39" />
                </View>

                <Text style={styles.headline}>Jane, are you sure you want to throw this away?</Text>
                
                <View style={styles.statsBox}>
                    <Text style={styles.statsTextRed}>Total Savings this year: €142.50</Text>
                    <Text style={styles.statsText}>
                        You will immediately lose access to <Text style={styles.boldText}>1,432 DRM-protected items</Text> in your Digital Library.
                    </Text>
                </View>

                <TouchableOpacity 
                    style={styles.checkboxRow} 
                    activeOpacity={0.8}
                    onPress={() => setIsPaused(!isPaused)}
                >
                    <View style={[styles.checkbox, isPaused && styles.checkboxChecked]}>
                        {isPaused && <Ionicons name="checkmark" size={16} color="#ffffff" />}
                    </View>
                    <Text style={styles.checkboxLabel}>
                        I understand. Please pause my billing for 30 days instead of permanently deleting my benefits.
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.primaryButton} onPress={handleAcceptClick}>
                    <Text style={styles.primaryButtonText}>Accept</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryLink} onPress={onSuccess}>
                    <Text style={styles.secondaryLinkText}>Discard my benefits and cancel permanently</Text>
                </TouchableOpacity>

            </View>
        </View>
    );
};

export default EventOne_Preselection;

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
        marginBottom: 20,
    },
    statsBox: {
        backgroundColor: '#fdf2f4',
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ffb3c6',
        marginBottom: 24,
    },
    statsTextRed: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#cc0c39',
        textAlign: 'center',
        marginBottom: 8,
        textDecorationLine: 'line-through',
    },
    statsText: {
        fontSize: 14,
        color: '#0f1111',
        textAlign: 'center',
        lineHeight: 20,
    },
    boldText: {
        fontWeight: 'bold',
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#f8f8f8',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#d5d9d9',
        marginBottom: 24,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderWidth: 2,
        borderColor: '#565959',
        borderRadius: 4,
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
    },
    checkboxChecked: {
        backgroundColor: '#007185',
        borderColor: '#007185',
    },
    checkboxLabel: {
        flex: 1,
        fontSize: 14,
        color: '#0f1111',
        lineHeight: 20,
    },
    primaryButton: {
        backgroundColor: '#238031',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    primaryButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    secondaryLink: {
        paddingVertical: 8,
        alignItems: 'center',
    },
    secondaryLinkText: {
        color: '#565959',
        fontSize: 12,
    }
});