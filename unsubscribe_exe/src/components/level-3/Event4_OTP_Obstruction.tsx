import { View, Text, StyleSheet, TouchableOpacity, Keyboard } from "react-native";
import { useEffect, useState } from "react";
import { OtpInput } from "react-native-otp-entry";
import Toast from "react-native-toast-message";

interface OTPObstructionProps {
    onSuccess: () => void;
}

const EventFour_OTPObstruction = ({ onSuccess }: OTPObstructionProps) => {
    const [expectedOtp, setExpectedOtp] = useState("");

    // generate random OTP Code and send a toast message
    const sendCode = () => {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setExpectedOtp(code);
    
        const timer = setTimeout(() => {
            Toast.show({
                type: 'info',
                text1: 'Messages • Now',
                text2: `Your verification code is ${code}. Do not share it.`,
                position: 'top',
                visibilityTime: 6000,
                topOffset: 50,
            });
        }, 1500);
        
        return () => clearTimeout(timer);
        
    }

    useEffect(() => {
        sendCode();
    }, []);

    // show message if OTP is wrong
    const handleTextChange = (text: string) => {
        if (text.length === 6 && text !== expectedOtp) {
            Toast.show({
                type: 'error',
                text1: 'Verification Failed',
                text2: 'Incorrect code. Please try again.',
                position: 'top',
                topOffset: 50,
            });
        }
    };

    // authenticate the user if OTP is correct
    const handleFilled = (text: string) => {
        if (text === expectedOtp) {
            Keyboard.dismiss();
            onSuccess();
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Security Verification</Text>
                <Text style={styles.subtitle}>
                    To protect your account, we have sent a 6-digit verification code to your registered device.
                </Text>
                
                <OtpInput
                    numberOfDigits={6}
                    focusColor="#3b82f6"
                    focusStickBlinkingDuration={500}
                    onTextChange={handleTextChange}
                    onFilled={handleFilled}
                    theme={{
                        containerStyle: styles.otpContainer,
                        pinCodeContainerStyle: styles.pinContainer,
                    }}
                />
                
                <TouchableOpacity style={styles.resendButton} onPress={() => sendCode()}>
                    <Text style={styles.resendText}>Resend Code</Text>
                </TouchableOpacity>
            </View>
            <Toast />
        </View>
    );
};

export default EventFour_OTPObstruction;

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
        padding: 24,
        width: '100%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#0f1111',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 14,
        color: '#565959',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 20,
    },
    otpContainer: {
        marginBottom: 32,
    },
    pinContainer: {
        width: 45,
        height: 55,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#d5d9d9',
    },
    resendButton: {
        alignItems: 'center',
        paddingVertical: 12,
    },
    resendText: {
        color: '#007185',
        fontSize: 14,
        fontWeight: 'bold',
    }
});