import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    cancelAnimation,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

//Timer Duration in milliseconds
const TOTAL_DURATION = 60000;

export type TimerState = 'IDLE' | 'RUNNING' | 'PAUSED';

interface PBarProps {
    status: TimerState;
    onFinished: () => void;
}

export const TimerProgressBar = ({ status, onFinished }: PBarProps) => {
    const progress = useSharedValue(0);
    const remaining = useSharedValue(TOTAL_DURATION);

    // on status change change animation on paused or off
    useEffect(() => {
        switch (status) {
            case 'IDLE':
                cancelAnimation(progress);
                progress.value = 0;
                remaining.value = TOTAL_DURATION;
                break;
            case 'RUNNING':
                progress.value = withTiming(1, { duration: remaining.value }, (finished) => {
                    if (finished) {
                        scheduleOnRN(onFinished);
                    }
                });
                break;
            case 'PAUSED':
                cancelAnimation(progress);
                remaining.value = TOTAL_DURATION * (1 - progress.value);
                break;
            default:
                console.log('Something went Wrong in the Animation Progress');
        }
    }, [status]);

    const fillStyle = useAnimatedStyle(() => {
        return {
            width: `${progress.value * 100}%`,
        };
    });

    return (
        <View style={styles.container}>
            <View style={styles.track}>
                <Animated.View style={[styles.fill, fillStyle]} />
            </View>
            {status === 'RUNNING' && <Text>Canceling ... please wait patiently</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 24,
        gap: 12,
    },

    track: {
        height: 20,
        backgroundColor: '#ddd',
        borderRadius: 999,
        overflow: 'hidden',
    },

    fill: {
        height: '100%',
        backgroundColor: '#3b82f6',
    },

    bodyText: {
        fontSize: 16,
        color: '#4b5563',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 30,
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
