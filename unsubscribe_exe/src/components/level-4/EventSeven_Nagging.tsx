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
        <ScrollView contentContainerStyle={globalStyles.container}>
            <TimerProgressBar status={status} onFinished={handleFinished} />
            <TouchableOpacity
                style={styles.button}
                onPress={() => {
                    setStatus('RUNNING');
                    triggerPopUp(stage);
                }}
            >
                <Text style={styles.buttonText}>Cancel Subscription</Text>
            </TouchableOpacity>
            <PopUpWindow visible={popUp} onClose={handleDecision}>
                {question}
            </PopUpWindow>
        </ScrollView>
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
