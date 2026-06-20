import { globalStyles, colors } from "@/styles/global";
import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useState, useEffect } from "react";
import fetchProducts from "@/utils/utils";
import { Product } from "@/utils/utils";


import SwitchPageButton from "@/components/SwitchPageButton";

const Profile = () => {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const loadData = async () => {
            const dataProducts = await fetchProducts(`https://fakestoreapi.com/products`);
            setProducts(dataProducts as Product[]);
        }
        loadData();
    }, [])

    return (
        <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 10, paddingBottom: 30}]}>

            <View style={profileStyles.headerContainer}>
                <View style={profileStyles.avatar}>
                    <Text style={profileStyles.avatarText}>JD</Text>
                </View>
                <View style={profileStyles.headerTextContainer}>
                    <Text style={profileStyles.greeting}>Hello, Jane!</Text>
                    <Text style={profileStyles.email}>jane.doe@gmail.com</Text>
                    <Text style={profileStyles.membership}>🌟 Premium Member</Text>
                </View>
            </View>

            <View style={profileStyles.quickActionsContainer}>
                <TouchableOpacity style={profileStyles.actionCard}>
                    <Text style={profileStyles.actionIcon}>📦</Text>
                    <Text style={profileStyles.actionText}>Orders</Text>
                </TouchableOpacity>
                <TouchableOpacity style={profileStyles.actionCard}>
                    <Text style={profileStyles.actionIcon}>↩️</Text>
                    <Text style={profileStyles.actionText}>Returns</Text>
                </TouchableOpacity>
                <TouchableOpacity style={profileStyles.actionCard}>
                    <Text style={profileStyles.actionIcon}>💬</Text>
                    <Text style={profileStyles.actionText}>Support</Text>
                </TouchableOpacity>
                <TouchableOpacity style={profileStyles.actionCard}>
                    <Text style={profileStyles.actionIcon}>💳</Text>
                    <Text style={profileStyles.actionText}>Balance</Text>
                </TouchableOpacity>
            </View>
            
            <View style={profileStyles.container}>
                <Text style={profileStyles.titles}>Your Orders</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={profileStyles.horizontalScroll}>
                    <View style={profileStyles.orderCard}>
                        <Text style={profileStyles.cardText}>Arriving Tomorrow</Text>
                        <View style={profileStyles.imagePlaceholder}>
                            {products.length > 0 && (
                                <Image
                                  style={[profileStyles.imageStyle, { aspectRatio: 3 / 4 }]} 
                                  source={{uri: products[Math.floor(Math.random() * 20)].image}}
                                  resizeMode="contain" 
                                />
                            )}
                        </View>
                    </View>
                    <View style={profileStyles.orderCard}>
                        <Text style={profileStyles.cardText}>Delivered Monday</Text>
                        <View style={profileStyles.imagePlaceholder}>
                            {products.length > 0 && (
                                <Image
                                  style={[profileStyles.imageStyle, { aspectRatio: 3 / 4 }]} 
                                  source={{uri: products[Math.floor(Math.random() * 20)].image}}
                                  resizeMode="contain" 
                                />
                            )}
                        </View>
                    </View>
                    <View style={profileStyles.orderCard}>
                        <Text style={profileStyles.cardText}>Delivered Last Week</Text>
                        <View style={profileStyles.imagePlaceholder}>
                            {products.length > 0 && (
                                <Image
                                  style={[profileStyles.imageStyle, { aspectRatio: 3 / 4 }]} 
                                  source={{uri: products[Math.floor(Math.random() * 20)].image}}
                                  resizeMode="contain" 
                                />
                            )}
                        </View>
                    </View>
                </ScrollView>
            </View>

            <View style={profileStyles.container}>
                <Text style={profileStyles.titles}>Buy again</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={profileStyles.horizontalScroll}>
                    <View style={profileStyles.buyAgainCard}>
                        <Text style={profileStyles.emoji}>🎧</Text>
                    </View>
                    <View style={profileStyles.buyAgainCard}>
                        <Text style={profileStyles.emoji}>☕</Text>
                    </View>
                    <View style={profileStyles.buyAgainCard}>
                        <Text style={profileStyles.emoji}>📚</Text>
                    </View>
                    <View style={profileStyles.buyAgainCard}>
                        <Text style={profileStyles.emoji}>🔋</Text>
                    </View>
                    <View style={profileStyles.buyAgainCard}>
                        <Text style={profileStyles.emoji}>👟</Text>
                    </View>
                </ScrollView>
            </View>

            <View style={profileStyles.container}>
                <Text style={profileStyles.titles}>Your Account</Text>
                <View style={[profileStyles.section, { marginTop: 15 }]}>
                    <SwitchPageButton isFirst page="/(subpages)/account" buttonContent="Account Settings" />
                    <SwitchPageButton page="/(dead-end)/login-security" buttonContent="Login & Security" />
                    <SwitchPageButton page="/(dead-end)/your-addresses" buttonContent="Your Addresses" />
                    <SwitchPageButton isLast page="/(dead-end)/contact-us" buttonContent="Contact Us" />
                </View>
            </View>
            
        </ScrollView>
    )
}

export default Profile

const profileStyles = StyleSheet.create({
    // --- NEUE STYLES FÜR HEADER UND QUICK ACTIONS ---
    headerContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        paddingHorizontal: 20,
        marginBottom: 25,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30, // Macht es zu einem perfekten Kreis
        backgroundColor: "#2563eb", // Schönes modernes Blau
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15,
        shadowColor: '#2563eb',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    avatarText: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
    },
    headerTextContainer: {
        justifyContent: "center",
    },
    greeting: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#111827",
    },
    email: {
        fontSize: 14,
        color: "#6b7280",
        marginTop: 4,
        fontWeight: "500",
    },
    membership: {
        fontSize: 14,
        color: "#6b7280",
        marginTop: 4,
        fontWeight: "500",
    },
    quickActionsContainer: {
        flexDirection: "row",
        flexWrap: "wrap", // Bricht in die nächste Zeile um, wenn kein Platz ist
        justifyContent: "space-between",
        width: "100%",
        paddingHorizontal: 20,
        marginBottom: 35,
    },
    actionCard: {
        width: "48%", // Zwei Karten pro Zeile (mit etwas Abstand in der Mitte)
        backgroundColor: "#fff",
        borderRadius: 16, // Modernere, weichere Ecken
        paddingVertical: 15,
        paddingHorizontal: 12,
        marginBottom: 15,
        alignItems: "center",
        flexDirection: "row", // Icon links, Text rechts
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08, // Sehr sanfter Schatten statt harter Linien
        shadowRadius: 8,
        elevation: 2,
    },
    actionIcon: {
        fontSize: 24,
        marginRight: 10,
    },
    actionText: {
        fontSize: 15,
        fontWeight: "600",
        color: "#374151",
    },
    titles: {
        fontWeight: "bold",
        fontSize: 24,
    },
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
        paddingLeft: 20,
        paddingRight: 20,
        marginBottom: 30,
    },
    section: {
        width: "100%"
    },
    horizontalScroll: {
        marginTop: 15,
        paddingBottom: 10,
    },
    orderCard: {
        width: 140,
        height: 150,
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: 12,
        marginRight: 15,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        justifyContent: "space-between",
        alignItems: "center",
    },
    cardText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#0f1111",
        lineHeight: 20,
        alignSelf: "flex-start",
        textAlign: "center",
        width: "100%",
    },
    imagePlaceholder: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: 85,
        height: 85,
        backgroundColor: "#fff",
        borderRadius: 6,
        overflow: "hidden", 
    },
    buyAgainCard: {
        width: 100,
        height: 100,
        backgroundColor: "#fff",
        borderRadius: 12,
        marginRight: 15,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        justifyContent: "center",
        alignItems: "center"
    },
    emoji: {
        fontSize: 40,
    },
    imageStyle: {
      width: "100%",
      height: "100%",
      aspectRatio: 1, 
      borderRadius: 8,
      backgroundColor: '#e5e7eb'
    }, 
})