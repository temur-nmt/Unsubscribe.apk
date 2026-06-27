import { useState } from 'react';
import { ScrollView, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import EventOne_Preselection from '@/components/(level-2)/Event1_Preselection_Confirmshame';
import EventTwo_Misdirection from '@/components/(level-2)/Event2_Misdirection_TrickWording';
import EventThree_ClickFatigue from '@/components/(level-2)/Event3_ClickFatigue';
import FailPage from '@/components/(level-2)/FailEvent';
import DarkPatternInfo from '@/components/DarkPatternInfo';
import ConfettiCannon from "react-native-confetti-cannon";


const CancelSubscriptionPage = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [hasFailed, setHasFailed] = useState(false);

    const triggerEventFailLevel = () => {
        setHasFailed(true);
    };

    if (hasFailed) {
        return <FailPage/>
    }

    if (currentStep === 1) {
        return <EventOne_Preselection 
                  onFail={triggerEventFailLevel} 
                  onSuccess={() => setCurrentStep(2)} 
               />;
    }

    if (currentStep === 2) {
        return <EventTwo_Misdirection 
                  onFail={triggerEventFailLevel} 
                  onSuccess={() => setCurrentStep(3)}
               />;
    }

    if (currentStep === 3) {
        return <EventThree_ClickFatigue 
                  onFail={triggerEventFailLevel} 
                  onSuccess={() => setCurrentStep(4)}

               />;
    }

    if (currentStep === 4) {
        return (
            <ScrollView contentContainerStyle={styles.container}>
                <DarkPatternInfo 
                        patternName="Preselection & Confirmshaming"
                        title="Guilted and Defaulted"
                        description="This pattern plays on your emotions and your tendency to accept default options. By pre-checking the 'pause' option and making the actual cancel link tiny and guilt-inducing, the design actively manipulates you into keeping the subscription."
                        url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/hindernisse2-en/"        
                />
                <DarkPatternInfo 
                        patternName="Misdirection & Trick Wording"
                        title="The Illusion of Danger"
                        description="Here, the interface weaponizes standard design rules against you. A fake security warning induces panic, while confusing wording obscures your choices. The green button, usually meant for 'proceed', actually aborts your cancellation, forcing you to click the 'dangerous' red button to achieve your goal."
                        url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/irref%C3%BChrung2-en/"
                />
                <DarkPatternInfo 
                        patternName="Click Fatigue & Cognitive Overload"
                        title="Death by a Thousand Toggles"
                        description="This trap is designed to exhaust your patience and mental bandwidth. By hiding a barrage of arbitrarily ordered, deceptively worded switches behind a single action, the system hopes you will either give up entirely or make a mistake just to get it over with."
                        url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/hindernisse2-en/"
                />
                <TouchableOpacity style={styles.button} onPress={() => router.push('/')}>
                    <Text style={styles.buttonText}>Proceed to Next Challenge</Text>
                </TouchableOpacity>
                <ConfettiCannon 
                    count={200} 
                    origin={{ x: -10, y: 0 }} 
                    fallSpeed={2500}
                    fadeOut={true}
                />
            </ScrollView>
        )
    }

}

export default CancelSubscriptionPage

const styles = StyleSheet.create({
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
    container: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        padding: 18
    }
})