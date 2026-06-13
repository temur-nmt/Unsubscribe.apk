import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Href, Link } from "expo-router";

interface SwitchPageProps {
    page: Href,
    buttonContent: string
}

const SwitchPageButton = ({page, buttonContent}: SwitchPageProps) => {
    return (
        <Link href={page} asChild>
            <TouchableOpacity style={switchButtonStyle.button}>
                <Text style={switchButtonStyle.text}>{buttonContent}</Text>
            </TouchableOpacity>
        </Link>
    )
}

export default SwitchPageButton

const switchButtonStyle = StyleSheet.create({
    button: {
        width: "100%",
        backgroundColor: "#f3f4f6",
        alignItems: "flex-start",
        paddingVertical: 15
    },
    text: {
        fontSize: 16
    }
})