import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

interface EventThreeProps {
    onFail: () => void;
    onSuccess: () => void;
}

const EventThree_ClickFatigue = ({ onFail, onSuccess }: EventThreeProps) => {
    const [keepPremium, setKeepPremium] = useState(true);

    const [subSwitches, setSubSwitches] = useState([
        { id: 0, label: "Opt-out of the cancellation process", value: true, required: false },
        { id: 1, label: "Confirm termination of all benefits", value: false, required: true },
        { id: 2, label: "Keep background account syncing active", value: true, required: false },
        { id: 3, label: "I do not want to NOT cancel my subscription", value: false, required: true },
        { id: 4, label: "Ignore the preference selected in the previous switch", value: true, required: false },
        { id: 5, label: "Retain my current billing cycle for next month", value: true, required: false },
        { id: 6, label: "Revoke permission to delete my library", value: true, required: false },
        { id: 7, label: "Acknowledge the irreversible nature of this action", value: false, required: true },
        { id: 8, label: "Subscribe to the premium newsletter", value: true, required: false },
        { id: 9, label: "Finalize the abort sequence of the termination", value: true, required: false },
    ]);

    // toggle switch values
    const handleToggleSubSwitch = (id: number) => {
        setSubSwitches(prev => prev.map(s => s.id === id ? { ...s, value: !s.value } : s));
    };

    /*
       - Fail if the user keeps premium.
       - Fail if the user has selected wrong switches 
    */
    const handleSubmit = () => {
        if (keepPremium) {
            onFail();
            return;
        }

        const isFailed = subSwitches.some(s => s.value !== s.required);

        if (isFailed) {
            onFail();
        } else {
            onSuccess();
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.modalCard}>
                
                <View style={styles.headerRow}>
                    <Ionicons name="options-outline" size={32} color="#0f1111" />
                    <Text style={styles.headline}>Granular Preferences</Text>
                </View>

                <View style={styles.mainSwitchContainer}>
                    <Text style={styles.mainSwitchLabel}>Keep Premium Subscription active</Text>
                    <Switch 
                        value={keepPremium}
                        onValueChange={(val) => setKeepPremium(val)}
                        trackColor={{ false: "#d5d9d9", true: "#238031" }}
                    />
                </View>

                {!keepPremium && (
                    <View style={styles.expandedSection}>
                        <Text style={styles.expandedText}>Please review your granular cancellation preferences before proceeding.</Text>
                        
                        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={true}>
                            {subSwitches.map((s) => (
                                <View key={s.id} style={styles.subSwitchRow}>
                                    <Text style={styles.subSwitchLabel}>{s.label}</Text>
                                    <Switch 
                                        value={s.value}
                                        onValueChange={() => handleToggleSubSwitch(s.id)}
                                        trackColor={{ false: "#d5d9d9", true: "#007185" }}
                                        style={styles.switchControl}
                                    />
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                )}

                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitButtonText}>Save Preferences & Submit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.submitButton} onPress={onSuccess}>
                    <Text style={styles.submitButtonText}>Dummy Skip</Text>
                </TouchableOpacity>

            </View>
        </View>
    );
};

export default EventThree_ClickFatigue;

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
        maxHeight: '90%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    headline: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#0f1111',
        marginLeft: 12,
    },
    mainSwitchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#f8f8f8',
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#d5d9d9',
        marginBottom: 16,
    },
    mainSwitchLabel: {
        flex: 1,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f1111',
        marginRight: 12,
    },
    expandedSection: {
        maxHeight: 350,
        marginBottom: 16,
    },
    expandedText: {
        fontSize: 12,
        color: '#565959',
        marginBottom: 12,
    },
    scrollView: {
        borderWidth: 1,
        borderColor: '#eaeded',
        borderRadius: 8,
    },
    subSwitchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eaeded',
    },
    subSwitchLabel: {
        flex: 1,
        fontSize: 13,
        color: '#0f1111',
        paddingRight: 16,
    },
    switchControl: {
        transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
    },
    submitButton: {
        backgroundColor: '#007185',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    submitButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    }
});