import { Text, View, StyleSheet, Button,TouchableOpacity } from 'react-native';
import { useContext, useEffect } from 'react';
import { FrustrationContext } from '../_layout';
import { router } from 'expo-router';
import DarkPatternInfo from '@/components/DarkPatternInfo';
import ConfettiCannon from "react-native-confetti-cannon";

export default function ConfirmCancelPage() {
    const { clickCount, stopCounting } = useContext(FrustrationContext);

    // stop counting the page clicks once you clear the level
    useEffect(() => {
        stopCounting();
    }, []);

    return (
        <View style={styles.container}>
            <DarkPatternInfo 
                        patternName="Roach Motel"
                        title="Easy to Enter, Hard to Leave"
                        description="This pattern makes subscribing effortless but turns cancellation into a maze. By burying the cancel button deep within obscure menus and masking it as plain text within a dense legal agreement, the system deliberately obstructs your path, hoping you will give up out of frustration."
                        url="https://www.deceptive.design/types/hard-to-cancel/n/hindernisse2-en/"        
                />
            <View style={styles.shamingBox}>
                <Text style={styles.shamingText}>
                    It took you exactly <Text style={styles.highlight}>{clickCount} clicks</Text> just to find this page. 
                </Text>
            </View>
            <TouchableOpacity style={styles.button} onPress={() => router.push('/(cancel-subscription)/cancel-subscription')}>
                <Text style={styles.buttonText}>Proceed to Next Challenge</Text>
            </TouchableOpacity>
            <ConfettiCannon 
                count={200} 
                origin={{ x: -10, y: 0 }} 
                fallSpeed={2500}
                fadeOut={true}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: 18,
        backgroundColor: '#ffffff'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    },
    shamingBox: {
        backgroundColor: '#fdf2f4',
        borderWidth: 1,
        borderColor: '#cc0c39',
        padding: 16,
        marginBottom: 18,
        borderRadius: 8,
    },
    shamingText: {
        fontSize: 16,
        color: '#0f1111',
        textAlign: 'center',
        lineHeight: 24,
    },
    highlight: {
        fontWeight: 'bold',
        color: '#cc0c39',
        fontSize: 18,
    },
    button: {
        backgroundColor: '#007185',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
        marginBottom: 40
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});