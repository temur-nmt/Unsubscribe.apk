import { globalStyles, colors } from "@/styles/global";
import { View, ScrollView, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';

const categories = [
    { id: '1', title: 'Electronics', icon: 'hardware-chip-outline' },
    { id: '2', title: 'Fashion', icon: 'shirt-outline' },
    { id: '3', title: 'Books', icon: 'book-outline' },
    { id: '4', title: 'Home & Garden', icon: 'home-outline' },
    { id: '5', title: 'Sports & Outdoors', icon: 'bicycle-outline' },
    { id: '6', title: 'Health & Beauty', icon: 'fitness-outline' },
    { id: '7', title: 'Toys & Games', icon: 'game-controller-outline' },
    { id: '8', title: 'Automotive', icon: 'car-sport-outline' },
    { id: '9', title: 'Groceries', icon: 'cart-outline' },
    { id: '10', title: 'Pet Supplies', icon: 'paw-outline' }
];

const Browse = () => {
    return (
        <ScrollView contentContainerStyle={[globalStyles.container, browseStyles.scrollContainer]}>
            <Text style={browseStyles.headerTitle}>Browse by Category</Text>
            
            <View style={browseStyles.gridContainer}>
                {categories.map((category) => (
                    <TouchableOpacity key={category.id} style={browseStyles.categoryCard}>
                        <View style={browseStyles.iconContainer}>
                            <Ionicons name={category.icon as any} size={28} color="#2563eb" />
                        </View>
                        <Text style={browseStyles.categoryTitle}>{category.title}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    )
}

export default Browse

const browseStyles = StyleSheet.create({
    scrollContainer: {
        justifyContent: "flex-start",
        paddingTop: 20,
        paddingBottom: 40,
        paddingHorizontal: 15,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#111827",
        marginBottom: 25,
        paddingLeft: 5,
    },
    gridContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    categoryCard: {
        width: "47%",
        backgroundColor: "#fff",
        borderRadius: 16,
        paddingVertical: 20,
        paddingHorizontal: 10,
        marginBottom: 15,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#f3f4f6",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    categoryTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        textAlign: "center",
    }
});