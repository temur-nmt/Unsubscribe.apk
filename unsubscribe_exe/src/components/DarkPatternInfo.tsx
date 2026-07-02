import { View, Text, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface DarkPatternInfoProps {
    patternName: string;
    title: string;
    description: string;
    url: string
}

const DarkPatternInfo = ({ patternName, title, description, url }: DarkPatternInfoProps) => {

    // opens info page
    const handeClick = (url: string) => {
        Linking.canOpenURL(url).then(supported => {
            if (supported) {
                Linking.openURL(url);
            } else {
                console.log(`ERROR: URI DOES NOT WORK: ${url}`)
            }
        })
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Ionicons name="school" size={48} color="#007185" style={styles.icon} />
                
                <Text style={styles.label}>OBSTACLE CLEARED</Text>
                <Text style={styles.patternName}>{patternName}</Text>
                
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
                <TouchableOpacity style={styles.Link} onPress={() => handeClick(url)}>
                    <Text style={styles.LinkText}>LEARN MORE</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default DarkPatternInfo;

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 18
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 24,
        width: '100%',
        alignItems: 'center',
        elevation: 5,
    },
    icon: {
        marginBottom: 16,
    },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#565959',
        letterSpacing: 1.5,
        marginBottom: 8,
    },
    patternName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#cc0c39',
        marginBottom: 16,
        textAlign: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#0f1111',
        marginBottom: 12,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        color: '#0f1111',
        lineHeight: 22,
        textAlign: 'center',
        marginBottom: 32,
    },
    Link: {
        paddingVertical: 8,
        alignItems: 'center',
    },
    LinkText: {
        color: '#565959',
        fontSize: 12,
    }
});