import { globalStyles, colors } from "@/styles/global";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useState } from "react";

const AIPage = () => {
    const [inputText, setInputText] = useState("");

    return (
        <KeyboardAvoidingView 
            style={[globalStyles.container, aiStyles.mainContainer]} 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView contentContainerStyle={aiStyles.scrollContainer}>
                
                <View style={aiStyles.offlineContainer}>
                    <View style={aiStyles.iconCircle}>
                        <Ionicons name="planet-outline" size={48} color="#9ca3af" />
                    </View>
                    <Text style={aiStyles.offlineTitle}>AI Assistant Unreachable</Text>
                    <Text style={aiStyles.offlineText}>
                        Your local AI model is currently offline or still booting up. The connection could not be established.
                    </Text>
                </View>

                <View style={aiStyles.suggestionsContainer}>
                    <Text style={aiStyles.suggestionsTitle}>Try asking later:</Text>
                    
                    <TouchableOpacity style={aiStyles.suggestionCard} activeOpacity={0.7}>
                        <View style={aiStyles.suggestionIcon}>
                            <Ionicons name="search-outline" size={20} color="#2563eb" />
                        </View>
                        <Text style={aiStyles.suggestionText}>Find me comfortable running shoes under $100</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={aiStyles.suggestionCard} activeOpacity={0.7}>
                        <View style={aiStyles.suggestionIcon}>
                            <Ionicons name="gift-outline" size={20} color="#2563eb" />
                        </View>
                        <Text style={aiStyles.suggestionText}>What are good tech gift ideas for teenagers?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={aiStyles.suggestionCard} activeOpacity={0.7}>
                        <View style={aiStyles.suggestionIcon}>
                            <Ionicons name="color-palette-outline" size={20} color="#2563eb" />
                        </View>
                        <Text style={aiStyles.suggestionText}>Show me outfits that match a dark green jacket</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>

            <View style={aiStyles.inputWrapper}>
                <TextInput
                    style={aiStyles.textInput}
                    placeholder="Message AI Assistant..."
                    placeholderTextColor="#9ca3af"
                    value={inputText}
                    onChangeText={setInputText}
                    editable={false} 
                />
                <TouchableOpacity style={aiStyles.sendButton} disabled={true}>
                    <Ionicons name="send" size={20} color="#fff" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    )
}

export default AIPage;

const aiStyles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: "space-between",
        backgroundColor: "#f9fafb",
    },
    scrollContainer: {
        paddingTop: 40,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    offlineContainer: {
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 30,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 30,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#f3f4f6",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 15,
    },
    offlineTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#111827",
        marginBottom: 10,
    },
    offlineText: {
        fontSize: 15,
        color: "#6b7280",
        textAlign: "center",
        lineHeight: 22,
    },
    suggestionsContainer: {
        width: "100%",
    },
    suggestionsTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 15,
        paddingLeft: 5,
    },
    suggestionCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },
    suggestionIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#eff6ff",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    suggestionText: {
        flex: 1,
        fontSize: 14,
        color: "#4b5563",
        lineHeight: 20,
    },
    inputWrapper: {
        flexDirection: "row",
        padding: 15,
        paddingBottom: Platform.OS === "ios" ? 30 : 15,
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderColor: "#e5e7eb",
        alignItems: "center",
    },
    textInput: {
        flex: 1,
        backgroundColor: "#f3f4f6",
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 12,
        fontSize: 15,
        color: "#111827",
        marginRight: 10,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#9ca3af", 
        alignItems: "center",
        justifyContent: "center",
    }
});