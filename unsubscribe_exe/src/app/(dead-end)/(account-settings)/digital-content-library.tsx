import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const DigitalContentLibraryPage = () => {
    const handleDownloadAll = () => {
        Alert.alert(
            "Storage Limit Exceeded",
            "Downloading your entire library requires 48.2 GB of free space. Please manage your connected devices first.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Manage Devices", onPress: () => router.push('/(dead-end)/connected-devices') }
            ]
        );
    };

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.scrollContent}>
            
            <View style={styles.headerSection}>
                <Text style={styles.pageTitle}>Digital Content Library</Text>
                <Text style={styles.pageSubTitle}>
                    View and manage the digital assets associated with your Premium account.
                </Text>
            </View>

            <View style={styles.heroBanner}>
                <View style={styles.heroTextContent}>
                    <Text style={styles.heroValue}>1,432</Text>
                    <Text style={styles.heroLabel}>Total Items in Library</Text>
                </View>
                <Ionicons name="cloud-done-outline" size={48} color="#007185" />
            </View>

            <View style={styles.warningBanner}>
                <Ionicons name="alert-circle" size={24} color="#cc0c39" />
                <Text style={styles.warningText}>
                    If your Premium Service Agreement is terminated, access to DRM-protected content may be permanently revoked.
                </Text>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>eBooks & Audiobooks</Text>
                    <Text style={styles.itemCount}>845 items</Text>
                </View>

                <View style={styles.contentRow}>
                    <View style={styles.iconBox}>
                        <Ionicons name="book-outline" size={28} color="#0f1111" />
                    </View>
                    <View style={styles.contentDetails}>
                        <Text style={styles.contentTitle}>Purchased & Borrowed Library</Text>
                        <Text style={styles.contentMeta}>Last synced: 2 hours ago</Text>
                    </View>
                    <TouchableOpacity style={styles.actionBtn}>
                        <Text style={styles.actionBtnText}>View</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Movies & TV Shows</Text>
                    <Text style={styles.itemCount}>312 items</Text>
                </View>

                <View style={styles.contentRow}>
                    <View style={styles.iconBox}>
                        <Ionicons name="film-outline" size={28} color="#0f1111" />
                    </View>
                    <View style={styles.contentDetails}>
                        <Text style={styles.contentTitle}>Premium Video Collection</Text>
                        <Text style={styles.contentMeta}>Contains DRM-restricted media</Text>
                    </View>
                    <TouchableOpacity style={styles.actionBtn}>
                        <Text style={styles.actionBtnText}>View</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Apps & Games</Text>
                    <Text style={styles.itemCount}>275 items</Text>
                </View>

                <View style={styles.contentRow}>
                    <View style={styles.iconBox}>
                        <Ionicons name="game-controller-outline" size={28} color="#0f1111" />
                    </View>
                    <View style={styles.contentDetails}>
                        <Text style={styles.contentTitle}>Cloud Gaming Saves</Text>
                        <Text style={styles.contentMeta}>Requires active subscription</Text>
                    </View>
                    <TouchableOpacity style={styles.actionBtn}>
                        <Text style={styles.actionBtnText}>View</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Bulk Actions</Text>
                
                <TouchableOpacity style={styles.primaryButton} onPress={handleDownloadAll}>
                    <Ionicons name="download-outline" size={20} color="#fff" />
                    <Text style={styles.primaryButtonText}>Download All Media for Offline Use</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryButton}>
                    <Text style={styles.secondaryButtonText}>Deregister Content from Old Devices</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.legalSection}>
                <Text style={styles.legalText}>
                    Content licenses are governed by the overarching Service Agreement.
                </Text>
                <TouchableOpacity onPress={() => router.push('/(dead-end)/membership-and-subscriptions')}>
                    <Text style={styles.legalLink}>Manage Memberships</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomFiller} />
        </ScrollView>
    );
};

export default DigitalContentLibraryPage;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
    scrollContent: {
        flexGrow: 1,
    },
    headerSection: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 16,
        marginBottom: 2,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 8,
    },
    pageSubTitle: {
        fontSize: 14,
        color: '#565959',
        lineHeight: 20,
    },
    heroBanner: {
        backgroundColor: '#e6f3f8',
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 2,
    },
    heroTextContent: {
        flex: 1,
    },
    heroValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#007185',
    },
    heroLabel: {
        fontSize: 14,
        color: '#0f1111',
        fontWeight: '500',
        marginTop: 4,
    },
    warningBanner: {
        backgroundColor: '#fdf2f4',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#d5d9d9',
        borderTopWidth: 1,
        borderTopColor: '#d5d9d9',
    },
    warningText: {
        fontSize: 14,
        color: '#cc0c39',
        marginLeft: 12,
        flex: 1,
        fontWeight: '500',
        lineHeight: 20,
    },
    section: {
        backgroundColor: '#ffffff',
        paddingVertical: 18,
        paddingHorizontal: 18,
        marginBottom: 6,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0f1111',
    },
    itemCount: {
        fontSize: 14,
        color: '#565959',
    },
    contentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eaeded',
        borderRadius: 8,
        padding: 12,
    },
    iconBox: {
        width: 48,
        height: 48,
        backgroundColor: '#f8f8f8',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#eaeded',
    },
    contentDetails: {
        flex: 1,
        marginLeft: 12,
    },
    contentTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#0f1111',
        marginBottom: 4,
    },
    contentMeta: {
        fontSize: 12,
        color: '#565959',
    },
    actionBtn: {
        backgroundColor: '#f8f8f8',
        borderWidth: 1,
        borderColor: '#d5d9d9',
        borderRadius: 6,
        paddingVertical: 6,
        paddingHorizontal: 12,
    },
    actionBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#0f1111',
    },
    primaryButton: {
        backgroundColor: '#007185',
        paddingVertical: 14,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#007185',
    },
    primaryButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
        marginLeft: 8,
    },
    secondaryButton: {
        backgroundColor: '#ffffff',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#d5d9d9',
    },
    secondaryButtonText: {
        color: '#0f1111',
        fontWeight: '500',
        fontSize: 14,
    },
    legalSection: {
        padding: 24,
        alignItems: 'center',
        backgroundColor: '#eaeded',
    },
    legalText: {
        fontSize: 12,
        color: '#565959',
        textAlign: 'center',
        marginBottom: 6,
    },
    legalLink: {
        color: '#007185',
        fontSize: 12,
        fontWeight: 'bold',
    },
    bottomFiller: {
        flex: 1,
        backgroundColor: '#eaeded',
    },
});