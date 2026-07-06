import {
    View,
    ScrollView,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Text,
    Modal,
    ViewProps,
} from 'react-native';
import { router, usePathname } from 'expo-router';
import { useEffect, useState, useRef } from 'react';
import { globalStyles } from '@/styles/global';
import PopUpWindow from '../PopUPWindow';
import { TimerProgressBar, TimerState } from '../TimerProgressBar';
import { Ionicons } from '@expo/vector-icons';

interface EventProps {
    onFail: () => void;
    onSuccess: () => void;
}

type Question = {
    text: String;
    correct: boolean;
};

export const EventSeven_Nagging = ({ onFail, onSuccess }: EventProps) => {
    //control pop up visibility
    const [popUp, setPopUp] = useState<boolean>(false);
    //control timer status
    const [status, setStatus] = useState<TimerState>('IDLE');
    //questions shown in pop up
    const [stage, setStage] = useState(0);
    const [question, setQuestion] = useState<String>('');
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // expand for more annoying pop ups
    const QUESTIONS: Question[] = [
        {
            text: 'Stop the cancellation? If you continue, we will not keep your data',
            correct: false,
        },
        {
            text: 'Are you sure that you want to cancle the subscription?',
            correct: true,
        },
        {
            text: 'Are you really sure that you want to cancle the subscription?',
            correct: true,
        },
        {
            text: 'Are you really really sure that you want to cancle the subscription?',
            correct: true,
        },
        {
            text: "Are you sure that you don't want to cancle the subscription?",
            correct: false,
        },
        {
            text: 'Special offer: 70% for 3 Months!!! \n Do you really want to miss out on this?',
            correct: true,
        },
    ];

    //handle progression through questions list
    const handleDecision = (confirm: boolean) => {
        const current = QUESTIONS[stage];
        //tmp var because async state updates
        var nextStage: number = 0;
        if (confirm === current.correct) {
            nextStage = stage + 1;
        } else {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
            setStage(0);
            onFail();
        }

        setStage(nextStage);
        setPopUp(false);
        setStatus('RUNNING');

        if (nextStage < QUESTIONS.length) {
            triggerPopUp(nextStage);
            return;
        }
        return;
    };

    //When timer finished clear pop ups, reset timer status and continue to next level
    const handleFinished = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setStatus('IDLE');
        onSuccess();
    };

    //Shows pop up component every 6 to 5 sekonds
    const triggerPopUp = (nextStage: number) => {
        //random 6-15 sek timer
        const delay = 6000 + Math.random() * 9000;

        timeoutRef.current = setTimeout(() => {
            const q = QUESTIONS[nextStage];
            setQuestion(q.text);
            setStatus('PAUSED');
            setPopUp(true);
        }, delay);
    };

    return (
        <ScrollView contentContainerStyle={styles.overlay}>
            <View style={styles.header}>
                <Ionicons name="warning-outline" size={42} color="#5CA4A9" />
                <Text style={styles.title}>
                    Subscription <Text style={styles.highlightText}>Cancellation</Text>
                </Text>

                <Text style={styles.bodyText}>
                    We just need to confirm a few things before proceeding. This may take a
                    moment...
                </Text>
            </View>

            <View style={styles.timerContainer}>
                <TimerProgressBar status={status} onFinished={handleFinished} />
            </View>

            <View style={styles.card}>
                <Ionicons name="close-circle-outline" size={28} color="#4b5563" />
                <Text style={styles.cardText}>Thinking of cancelling your subscription?</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                        setStatus('RUNNING');
                        triggerPopUp(stage);
                    }}
                >
                    <Text style={styles.buttonText}>Cancel Subscription</Text>
                </TouchableOpacity>
            </View>

            <PopUpWindow visible={popUp} onClose={handleDecision}>
                <View style={styles.popupContent}>
                    <Ionicons name="help-circle-outline" size={26} color="#5CA4A9" />
                    <Text style={styles.popupText}>{question}</Text>
                </View>
            </PopUpWindow>
        </ScrollView>
    );
};
const styles = StyleSheet.create({
    overlay: {
        flexGrow: 1,
        backgroundColor: '#f3f4f6',
        alignItems: 'center',
        paddingVertical: 40,
        paddingHorizontal: 20,
    },

    header: {
        alignItems: 'center',
        marginBottom: 30,
    },

    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#1f2937',
        marginTop: 12,
        textAlign: 'center',
    },

    highlightText: {
        color: '#ff0000',
        fontWeight: '900',
    },

    bodyText: {
        fontSize: 15,
        color: '#4b5563',
        textAlign: 'center',
        lineHeight: 22,
        marginTop: 10,
        paddingHorizontal: 10,
    },

    timerContainer: {
        width: '100%',
        marginBottom: 25,
    },

    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
        marginBottom: 20,
    },

    cardText: {
        fontSize: 16,
        color: '#374151',
        textAlign: 'center',
        marginVertical: 12,
        fontWeight: '500',
    },

    button: {
        backgroundColor: '#5CA4A9',
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 10,
        marginTop: 10,
        width: '100%',
        alignItems: 'center',
    },

    buttonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f1111',
    },

    popupContent: {
        alignItems: 'center',
        gap: 10,
        padding: 10,
    },

    popupText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1f2937',
        textAlign: 'center',
        lineHeight: 22,
    },
});
