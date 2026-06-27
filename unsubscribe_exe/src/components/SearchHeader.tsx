import { View, TextInput, StyleSheet, TouchableOpacity, Text } from "react-native";
import { router, usePathname, useSegments } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const SearchHeader = () => {

    const pathname = usePathname();
    const segments = useSegments();

    const isMainTab = segments[0] === '(tabs)';
    const isCancelPage = pathname.includes('cancel-subscription') ||pathname.includes('confirm-cancel')
    const isSubpage = !isMainTab;
    const isAiPage = pathname.includes('ai');

    const handleGoBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace('/');
        }
    };

    if (isAiPage) {
        return (
            <View style={{paddingBottom: 10}}>
                <Text style={{fontSize: 24, fontWeight: "bold", textAlign: "center"}}>AskAndy</Text>
            </View>
        );
    }

    if (isCancelPage) {
        return null;
    }

    return(
        <View style={headerStyles.container}>
            {isSubpage && <TouchableOpacity 
                onPress={handleGoBack} 
                style={headerStyles.backButton}
            >
                <Ionicons name="arrow-back" size={26} color="#1f2937" />
            </TouchableOpacity>}
            <View style={headerStyles.searchbar}>
                <Ionicons name="search" size={20} color="#888" style={headerStyles.icon} />
                
                <TextInput 
                    style={headerStyles.input}
                    placeholder="Search"
                    placeholderTextColor="#888"
                />
            </View>
        </View>
    )
}

export default SearchHeader

const headerStyles = StyleSheet.create({
    container: {
        display: "flex",
        flexDirection: "row",
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#f3f4f6',
        alignItems: "center"
    },
    searchbar: {
        flexDirection: "row",
        flex: 1,
        alignItems: "center",
        backgroundColor: "#e5e7eb",
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 40,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: "#1f2937",
    },
    backButton: {
        marginRight: 12,
        padding: 4,
    },
})