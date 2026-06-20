import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Href, Link } from "expo-router";

interface SwitchPageProps {
    page: Href;
    buttonContent: string;
    isFirst?: boolean;
    isLast?: boolean;
}

const SwitchPageButton = ({page, buttonContent, isFirst, isLast}: SwitchPageProps) => {
    
    const flattenedStyle = StyleSheet.flatten([
        switchButtonStyle.buttonBase,
        isFirst && switchButtonStyle.topButton,
        isLast && switchButtonStyle.bottomButton
    ]);

    return (
        <Link href={page} asChild>
            <TouchableOpacity style={flattenedStyle}>
                <Text style={switchButtonStyle.text}>{buttonContent}</Text>
            </TouchableOpacity>
        </Link>
    )
}

export default SwitchPageButton;

const switchButtonStyle = StyleSheet.create({
    buttonBase: {
        width: "100%",
        backgroundColor: "#f3f4f6",
        alignItems: "flex-start",
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderColor: "#e5e7eb",
    },
    topButton: {
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    bottomButton: {
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        borderBottomWidth: 0, 
    },
    text: {
        fontSize: 16,
        color: "#0f1111", 
    }
});