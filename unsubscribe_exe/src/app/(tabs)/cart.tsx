import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Link } from "expo-router";

const Cart = () => {

    return (
        <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 20, paddingBottom: 40}]}>
            
            <View style={cartStyles.emptyContainer}>
                <View style={cartStyles.iconCircle}>
                    <Text style={cartStyles.icon}>🛒</Text>
                </View>
                <Text style={cartStyles.emptyTitle}>Your Cart is currently empty</Text>
                <Text style={cartStyles.emptyText}>
                    Looks like you haven't put anything in your shopping cart. Browse our wide selection of products and find what you need!
                </Text>

                <Link href="/browse" asChild>
                    <TouchableOpacity style={cartStyles.shopButton}>
                        <Text style={cartStyles.shopButtonText}>Browse</Text>
                    </TouchableOpacity>
                </Link>
            </View>

            <View style={cartStyles.recommendationsContainer}>
                <Text style={cartStyles.sectionTitle}>This could be to your liking...</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={cartStyles.horizontalScroll}>
                    
                    <View style={cartStyles.productCard}>
                        <Image
                            source={{ uri: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png" }}
                            style={cartStyles.productImage}
                            resizeMode="contain"
                        />
                        <View style={cartStyles.productInfo}>
                            <Text style={cartStyles.productTitle} numberOfLines={2}>Fjallraven - Foldsack No. 1 Backpack</Text>
                            <Text style={cartStyles.productPrice}>109.95 €</Text>
                        </View>
                        <TouchableOpacity style={cartStyles.addButton}>
                            <Text style={cartStyles.addButtonText}>Add to Cart</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={cartStyles.productCard}>
                        <Image
                            source={{ uri: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" }}
                            style={cartStyles.productImage}
                            resizeMode="contain"
                        />
                        <View style={cartStyles.productInfo}>
                            <Text style={cartStyles.productTitle} numberOfLines={2}>Mens Casual Premium T-Shirts</Text>
                            <Text style={cartStyles.productPrice}>22.30 €</Text>
                        </View>
                        <TouchableOpacity style={cartStyles.addButton}>
                            <Text style={cartStyles.addButtonText}>Add to Cart</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={cartStyles.productCard}>
                        <Image
                            source={{ uri: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png" }}
                            style={cartStyles.productImage}
                            resizeMode="contain"
                        />
                        <View style={cartStyles.productInfo}>
                            <Text style={cartStyles.productTitle} numberOfLines={2}>Mens Cotton Jacket</Text>
                            <Text style={cartStyles.productPrice}>55.99 €</Text>
                        </View>
                        <TouchableOpacity style={cartStyles.addButton}>
                            <Text style={cartStyles.addButtonText}>Add to Cart</Text>
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </View>

        </ScrollView>
    )
}

export default Cart

const cartStyles = StyleSheet.create({
    emptyContainer: {
        width: "100%",
        backgroundColor: "#fff",
        borderRadius: 16,
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: "center",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 40,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#f3f4f6",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    icon: {
        fontSize: 40,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#111827",
        marginBottom: 10,
        textAlign: "center",
    },
    emptyText: {
        fontSize: 15,
        color: "#6b7280",
        textAlign: "center",
        lineHeight: 22,
        marginBottom: 25,
        paddingHorizontal: 10,
    },
    shopButton: {
        backgroundColor: "#5CA4A9",
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderRadius: 25,
        shadowColor: '#5CA4A9',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 4,
    },
    shopButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },

    // --- Empfehlungen Styles ---
    recommendationsContainer: {
        width: "100%",
        paddingHorizontal: 10,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#111827",
        marginBottom: 15,
        paddingLeft: 10,
    },
    horizontalScroll: {
        paddingBottom: 20,
        paddingLeft: 10,
    },
    productCard: {
        width: 150,
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 12,
        marginRight: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
        justifyContent: "space-between",
    },
    productImage: {
        width: "100%",
        height: 120,
        marginBottom: 10,
    },
    productInfo: {
        marginBottom: 15,
    },
    productTitle: {
        fontSize: 13,
        fontWeight: "500",
        color: "#374151",
        marginBottom: 6,
        lineHeight: 18,
    },
    productPrice: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#111827",
    },
    addButton: {
        backgroundColor: "#f3f4f6",
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#e5e7eb",
    },
    addButtonText: {
        color: "#2563eb",
        fontWeight: "600",
        fontSize: 13,
    },
});