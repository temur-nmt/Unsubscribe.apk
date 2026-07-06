import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const WinScreen = () => {
    return (
        <View style={styles.overlay}>
            <ConfettiCannon count={200} origin={{ x: -10, y: 0 }} fallSpeed={2500} fadeOut={true} />

            <Ionicons name="trophy" size={80} color="#5CA4A9" style={styles.icon} />

            <Text style={styles.title}>
                You <Text style={styles.highlightText}>Won!</Text>
            </Text>

            <Text style={styles.bodyText}>
                Congratulations! You’ve successfully completed the challenge. Remember these
                patterns the next time you browse on a real site. They appear more often than we
                think. Click to return to start.
            </Text>
            <TouchableOpacity style={styles.button} onPress={() => router.replace('/(tabs)/')}>
                <Text>Return Home</Text>
            </TouchableOpacity>
        </View>
    );
};

export default WinScreen;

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
        paddingHorizontal: 20,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    button: {
        backgroundColor: '#5CA4A9',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#5CA4A9',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0f1111',
    },
});
