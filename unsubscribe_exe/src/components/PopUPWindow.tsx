import { View, StyleSheet, TouchableOpacity, Text, Modal, TextProps } from 'react-native';
import { useState } from 'react';

interface PopUpWindowProps extends TextProps {
    visible: boolean;
    onClose: (confirm: boolean) => void;
}

const PopUpWindow = ({ visible, onClose, children }: PopUpWindowProps) => {
    return (
        <Modal
            visible={visible}
            animationType="none"
            transparent={false}
            onRequestClose={() => onClose(false)}
        >
            <View style={styles.overlay}>
                <Text style={styles.title}>Cancel Subscription</Text>

                <Text style={styles.bodyText}>{children}</Text>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.primaryGreenButton}
                        onPress={() => onClose(true)}
                    >
                        <Text style={styles.primaryGreenButtonText}>Confirm</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.dangerRedButton} onPress={() => onClose(false)}>
                        <Text style={styles.dangerRedButtonText}>Deny</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: '#f3f4f6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 10,
    },
    highlightText: {
        fontWeight: 'bold',
        color: '#ff0000',
    },
    bodyText: {
        fontSize: 16,
        color: '#4b5563',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 30,
    },
    primaryGreenButton: {
        backgroundColor: '#238031',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 8,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    primaryGreenButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    dangerRedButton: {
        backgroundColor: 'transparent',
        borderColor: '#cc0c39',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 8,
        borderWidth: 1,
        alignItems: 'center',
    },
    dangerRedButtonText: {
        color: '#cc0c39',
        fontSize: 14,
        fontWeight: 'bold',
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 12,
    },
});

export default PopUpWindow;
