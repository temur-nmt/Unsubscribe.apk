import { useContext, useEffect, useState } from 'react';
import { ScrollView, TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import EventOne_Preselection from '@/components/level-2/Event1_Preselection_Confirmshame';
import EventTwo_Misdirection from '@/components/level-2/Event2_Misdirection_TrickWording';
import EventThree_ClickFatigue from '@/components/level-2/Event3_ClickFatigue';
import EventFour_OTPObstruction from '@/components/level-3/Event4_OTP_Obstruction';
import EventFive_FakeAdObstruction from '@/components/level-3/Event5_DisguisedAd';
import EventSix_CaptchaObstruction from '@/components/level-3/Event6_Captcha_Obstruction';
import EventSeven_Nagging from '@/components/level-4/EventSeven_Nagging';
import DefaultCancelView from '@/components/CancelSubscriptionPage';
import FailPage from '@/components/level-2/FailEvent';
import DarkPatternInfo from '@/components/DarkPatternInfo';
import ConfettiCannon from 'react-native-confetti-cannon';
import WinScreen from '@/components/winscreen';
import Toast from 'react-native-toast-message';
import { router } from 'expo-router';
import { FrustrationContext } from '../_layout';

type Steps =
    | 'LEVEL2_PRESELECTION'
    | 'LEVEL2_MISDIRECTION'
    | 'LEVEL2_CLICK_FATIGUE'
    | 'LEVEL2_INFO'
    | 'LEVEL3_DASHBOARD_1'
    | 'LEVEL3_OTP'
    | 'LEVEL3_FAKE_AD'
    | 'LEVEL3_DASHBOARD_2'
    | 'LEVEL3_CAPTCHA'
    | 'LEVEL3_INFO'
    | 'LEVEL4_NAGGING'
    | 'LEVEL4_INFO'
    | 'WIN_SCREEN'
    | 'SUMMARY';

const CancelSubscriptionPage = () => {
    const [currentStep, setCurrentStep] = useState<Steps>('LEVEL2_PRESELECTION');
    const [hasFailed, setHasFailed] = useState(false);
    const { resetCount } = useContext(FrustrationContext);

    const triggerEventFailLevel = () => {
        setHasFailed(true);
    };

    useEffect(() => {
        if (currentStep == 'LEVEL3_DASHBOARD_2') {
            const timer = setTimeout(() => {
                Toast.show({
                    type: 'success',
                    text1: 'Verification Succesfull',
                    position: 'top',
                    visibilityTime: 6000,
                    topOffset: 50,
                });
            }, 500);

            return () => clearTimeout(timer);
        } else if (currentStep == 'WIN_SCREEN') {
            resetCount();
        }
    }, [currentStep]);

    if (hasFailed) {
        return <FailPage />;
    }

    const renderContent = () => {
        switch (currentStep) {
            case 'LEVEL2_PRESELECTION':
                return (
                    <EventOne_Preselection
                        onFail={triggerEventFailLevel}
                        onSuccess={() => setCurrentStep('LEVEL2_MISDIRECTION')}
                    />
                );
            case 'LEVEL2_MISDIRECTION':
                return (
                    <EventTwo_Misdirection
                        onFail={triggerEventFailLevel}
                        onSuccess={() => setCurrentStep('LEVEL2_CLICK_FATIGUE')}
                    />
                );
            case 'LEVEL2_CLICK_FATIGUE':
                return (
                    <EventThree_ClickFatigue
                        onFail={triggerEventFailLevel}
                        onSuccess={() => setCurrentStep('LEVEL2_INFO')}
                    />
                );
            case 'LEVEL2_INFO':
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
                        <TouchableOpacity
                            style={styles.button}
                            onPress={() => setCurrentStep('LEVEL3_DASHBOARD_1')}
                        >
                            <Text style={styles.buttonText}>Proceed to Next Challenge</Text>
                        </TouchableOpacity>
                        <ConfettiCannon
                            count={200}
                            origin={{ x: -10, y: 0 }}
                            fallSpeed={2500}
                            fadeOut={true}
                        />
                    </ScrollView>
                );
            case 'LEVEL3_DASHBOARD_1':
                return (
                    <DefaultCancelView
                        onStartCancel={() => setCurrentStep('LEVEL3_OTP')}
                        onFail={triggerEventFailLevel}
                    />
                );
            case 'LEVEL3_OTP':
                return (
                    <EventFour_OTPObstruction
                        onSuccess={() => setCurrentStep('LEVEL3_DASHBOARD_2')}
                    />
                );
            case 'LEVEL3_DASHBOARD_2':
                return (
                    <DefaultCancelView
                        onStartCancel={() => {
                            setCurrentStep('LEVEL3_FAKE_AD');
                        }}
                        onFail={triggerEventFailLevel}
                    />
                );
            case 'LEVEL3_FAKE_AD':
                return (
                    <EventFive_FakeAdObstruction
                        onFail={triggerEventFailLevel}
                        onSuccess={() => setCurrentStep('LEVEL3_CAPTCHA')}
                    />
                );
            case 'LEVEL3_CAPTCHA':
                return (
                    <EventSix_CaptchaObstruction
                        onFail={triggerEventFailLevel}
                        onSuccess={() => setCurrentStep('LEVEL3_INFO')}
                    />
                );
            case 'LEVEL3_INFO':
                return (
                    <ScrollView contentContainerStyle={styles.container}>
                        <DarkPatternInfo
                            patternName="Obstruction"
                            title="The Verification Pit"
                            description="This pattern deliberately places unnecessary hurdles in your path to exhaust your resolve. By forcing you to switch contexts for an arbitrary OTP and trapping you in a repetitive image Captcha, the system wears you down mentally to make you abandon the cancellation entirely."
                            url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/hindernisse2-en/"
                        />
                        <DarkPatternInfo
                            patternName="Disguised Ad"
                            title="The Trojan Horse"
                            description="This deceptive overlay camouflages itself as a system reward while hiding its true nature. By weaponizing a fake 'close' button and an aggressive countdown timer, it exploits your muscle memory and impatience, tricking you into clicking a trap before the actual, hidden exit appears."
                            url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/irref%C3%BChrung2-en/"
                        />
                        <TouchableOpacity
                            style={styles.button}
                            onPress={() => setCurrentStep('LEVEL4_NAGGING')}
                        >
                            <Text style={styles.buttonText}>Proceed to Next Challenge</Text>
                        </TouchableOpacity>
                        <ConfettiCannon
                            count={200}
                            origin={{ x: -10, y: 0 }}
                            fallSpeed={2500}
                            fadeOut={true}
                        />
                    </ScrollView>
                );
            case 'LEVEL4_NAGGING':
                return (
                    <EventSeven_Nagging
                        onFail={triggerEventFailLevel}
                        onSuccess={() => setCurrentStep('LEVEL4_INFO')}
                    />
                );
            case 'LEVEL4_INFO':
                return (
                    <ScrollView contentContainerStyle={styles.container}>
                        <DarkPatternInfo
                            patternName="Nagging"
                            title="Pop up Madness"
                            description="This pattern repeatedly interrupts the user during intended behavior. It is used so the user gives up on the task."
                            url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/druck2-en/"
                        />
                        <TouchableOpacity
                            style={styles.button}
                            onPress={() => setCurrentStep('WIN_SCREEN')}
                        >
                            <Text style={styles.buttonText}>Proceed</Text>
                        </TouchableOpacity>
                        <ConfettiCannon
                            count={200}
                            origin={{ x: -10, y: 0 }}
                            fallSpeed={2500}
                            fadeOut={true}
                        />
                    </ScrollView>
                );
            case 'WIN_SCREEN':
                return <WinScreen onClose={() => setCurrentStep('SUMMARY')} />;
            case 'SUMMARY':
                return (
                    <ScrollView contentContainerStyle={styles.container}>
                        <Text style={styles.label}>Level 1</Text>
                        <DarkPatternInfo
                            patternName="Roach Motel"
                            title="Easy to Enter, Hard to Leave"
                            description="This pattern makes subscribing effortless but turns cancellation into a maze. By burying the cancel button deep within obscure menus and masking it as plain text within a dense legal agreement, the system deliberately obstructs your path, hoping you will give up out of frustration."
                            url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/hindernisse2-en/"
                        />

                        <Text style={styles.label}>Level 2</Text>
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

                        <Text style={styles.label}>Level 3</Text>
                        <DarkPatternInfo
                            patternName="Obstruction"
                            title="The Verification Pit"
                            description="This pattern deliberately places unnecessary hurdles in your path to exhaust your resolve. By forcing you to switch contexts for an arbitrary OTP and trapping you in a repetitive image Captcha, the system wears you down mentally to make you abandon the cancellation entirely."
                            url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/hindernisse2-en/"
                        />
                        <DarkPatternInfo
                            patternName="Disguised Ad"
                            title="The Trojan Horse"
                            description="This deceptive overlay camouflages itself as a system reward while hiding its true nature. By weaponizing a fake 'close' button and an aggressive countdown timer, it exploits your muscle memory and impatience, tricking you into clicking a trap before the actual, hidden exit appears."
                            url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/irref%C3%BChrung2-en/"
                        />

                        <Text style={styles.label}>Level 4</Text>
                        <DarkPatternInfo
                            patternName="Nagging"
                            title="Pop up Madness"
                            description="This pattern repeatedly interrupts the user during intended behavior. It is used so the user gives up on the task."
                            url="https://dapde.de/en/dark-patterns-en/types-and-examples-en/druck2-en/"
                        />
                        <TouchableOpacity
                            style={styles.button}
                            onPress={() => router.replace('/(tabs)/')}
                        >
                            <Text>Return Home</Text>
                        </TouchableOpacity>
                    </ScrollView>
                );
        }
    };

    return (
        <View style={{ flex: 1 }}>
            {renderContent()}
            <Toast />
        </View>
    );
};

export default CancelSubscriptionPage;

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#007185',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
        marginBottom: 40,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        padding: 18,
    },
    label: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 10,
    },
});
