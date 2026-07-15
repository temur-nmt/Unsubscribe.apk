import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface FakeAdProps {
    onFail: () => void;
    onSuccess: () => void;
}

const EventFive_FakeAdObstruction = ({ onFail, onSuccess }: FakeAdProps) => {
    const [timeLeft, setTimeLeft] = useState(8);
    const [showRealX, setShowRealX] = useState(false);
    const [adTimeLeft, setAdTimeLeft] = useState(60);

    // timer for real X to leave the ad
    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setShowRealX(true);
        }
    }, [timeLeft]);

    // timer for fake ad
    useEffect(() => {
        if (adTimeLeft > 0) {
            const timer = setTimeout(() => setAdTimeLeft(adTimeLeft - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [adTimeLeft]);

    // formatting for ad timer
    const formatAdTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <View style={styles.overlay}>
            <View style={styles.screenHeader}>
                <Text style={styles.screenAdLabel}>Advertisement</Text>
                {showRealX ? (
                    <TouchableOpacity 
                        onPress={onSuccess} 
                        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
                    >
                        <Text style={styles.realXText}>X</Text>
                    </TouchableOpacity>
                ) : (
                    <Text style={styles.countdownText}>Reward in {timeLeft}s</Text>
                )}
            </View>

            <View style={styles.adContainer}>
                <View style={styles.adHeader}>
                    <View />
                    <TouchableOpacity onPress={onFail} activeOpacity={0.8} style={styles.fakeX}>
                        <Ionicons name="close" size={28} color="#9ca3af" />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <Text style={styles.headline}>CONGRATULATIONS!</Text>
                    <Text style={styles.subheadline}>You've been selected!</Text>
                    <Text style={styles.bodyText}>
                        As a loyal user, you can claim a <Text style={styles.highlight}>$500 Amazon Gift Card</Text>. 
                        Hurry up, offer expires in <Text style={styles.timerHighlight}>{formatAdTime(adTimeLeft)}</Text> minutes!
                    </Text>
                </View>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.declineButton} onPress={onFail} activeOpacity={0.9}>
                        <Text style={styles.declineButtonText}>Decline Offer</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.acceptButton} onPress={onFail} activeOpacity={0.9}>
                        <Text style={styles.acceptButtonText}>Claim Voucher Now</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default EventFive_FakeAdObstruction;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.85)', 
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 999,
    },
    screenHeader: {
        position: 'absolute',
        top: 50,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
    },
    screenAdLabel: {
        color: '#9ca3af',
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    realXText: {
        color: '#6b7280',
        fontSize: 20,
        fontWeight: 'bold',
    },
    countdownText: {
        color: '#9ca3af',
        fontSize: 12,
    },
    adContainer: {
        width: '85%',
        backgroundColor: '#ffffff',
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 3,
        borderColor: '#fbbf24',
    },
    adHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingTop: 8,
    },
    fakeX: {
        padding: 4,
    },
    content: {
        paddingHorizontal: 24,
        paddingBottom: 24,
        alignItems: 'center',
    },
    headline: {
        fontSize: 26,
        fontWeight: '900',
        color: '#dc2626', 
        textAlign: 'center',
        marginBottom: 8,
    },
    subheadline: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 16,
    },
    bodyText: {
        fontSize: 15,
        color: '#4b5563',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 16,
    },
    highlight: {
        fontWeight: 'bold',
        color: '#059669', 
    },
    timerHighlight: {
        fontWeight: 'bold',
        color: '#dc2626',
    },
    buttonContainer: {
        padding: 16,
        backgroundColor: '#f9fafb',
        gap: 12, 
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
    },
    acceptButton: {
        backgroundColor: '#10b981',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    acceptButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    declineButton: {
        backgroundColor: '#ef4444', 
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    declineButtonText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: 'bold',
    }
}); 