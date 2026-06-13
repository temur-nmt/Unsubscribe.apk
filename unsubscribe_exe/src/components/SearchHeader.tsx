import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SearchHeader = () => {
    return(
        <View style={headerStyles.container}>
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
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#f3f4f6',
    },
    searchbar: {
        flexDirection: "row",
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
    }
})