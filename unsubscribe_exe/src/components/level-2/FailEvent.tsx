import { View, Text, StyleSheet, TouchableOpacity, Vibration } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";
import { router } from "expo-router";
import { FrustrationContext } from "@/app/_layout";
import { useContext, useEffect } from "react";

const FailPage = () => {

    const { resetCount } = useContext(FrustrationContext);

    // reset counter and send user back to start
    const handleClick = () => {
        resetCount();
        router.dismissAll();
    }

    useEffect(() => {
        Vibration.vibrate(1000);
    }, [])

    return (
        <View style={styles.container}>
            <ConfettiCannon 
                count={200} 
                origin={{ x: -10, y: 0 }} 
                fallSpeed={2500}
                fadeOut={true}
            />
            
            <View style={styles.card}>
                <Text style={styles.headline}>Success! 🎉</Text>
                <Text style={styles.subText}>
                    Your Premium Benefits remain active. Thank you for your continued loyalty!
                </Text>
                
                <TouchableOpacity 
                    style={styles.button} 
                    onPress={handleClick}
                >
                    <Text style={styles.buttonText}>Damn it...</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default FailPage;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eaeded',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 18,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 32,
        width: '100%',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        zIndex: 10,
    },
    headline: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#238031',
        marginBottom: 16,
    },
    subText: {
        fontSize: 16,
        color: '#0f1111',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
    },
    button: {
        backgroundColor: '#cc0c39',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    }
});