import { Text, View, StyleSheet, Button } from 'react-native';
import { useContext, useEffect } from 'react';
import { FrustrationContext } from '../_layout';
import { router } from 'expo-router';

/*
    THIS IS A PLACEHOLDER

    TODO: REPLACE WITH ACTUAL LEVEL 2
*/

export default function ConfirmCancelPage() {
    const { clickCount, stopCounting } = useContext(FrustrationContext);

    useEffect(() => {
        stopCounting();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Are you sure you want to leave?</Text>
            
            <View style={styles.shamingBox}>
                <Text style={styles.shamingText}>
                    It took you exactly <Text style={styles.highlight}>{clickCount} clicks</Text> just to find this page. 
                </Text>
                <Button title='DUMMYCONTINUE' onPress={() => router.push("/(cancel-subscription)/cancel-subscription")}/>
            </View>
            
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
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
    }
});