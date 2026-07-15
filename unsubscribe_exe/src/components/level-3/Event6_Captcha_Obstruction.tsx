import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ImageCaptchaProps {
    onFail: () => void;
    onSuccess: () => void;
}

const baseGrid = [
    { id: 1, icon: 'car', isTarget: true },
    { id: 2, icon: 'bus', isTarget: false },
    { id: 3, icon: 'bicycle', isTarget: false },
    { id: 4, icon: 'car-sport', isTarget: true },
    { id: 5, icon: 'train', isTarget: false },
    { id: 6, icon: 'airplane', isTarget: false },
    { id: 7, icon: 'car', isTarget: true },
    { id: 8, icon: 'boat', isTarget: false },
    { id: 9, icon: 'subway', isTarget: false },
];

const invertedGrid = [
    { id: 1, icon: 'car', isTarget: false },
    { id: 2, icon: 'bus', isTarget: true },
    { id: 3, icon: 'bicycle', isTarget: true },
    { id: 4, icon: 'car-sport', isTarget: false },
    { id: 5, icon: 'train', isTarget: true },
    { id: 6, icon: 'airplane', isTarget: true },
    { id: 7, icon: 'car', isTarget: false },
    { id: 8, icon: 'boat', isTarget: true },
    { id: 9, icon: 'subway', isTarget: true },
];

const EventSix_Captcha_Obstruction = ({ onFail, onSuccess }: ImageCaptchaProps) => {
    const [grid, setGrid] = useState(baseGrid);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [error, setError] = useState(false);
    const [attempts, setAttempts] = useState(0);

    useEffect(() => {
        shuffleGrid();
    }, []);
    useEffect(() => {
        if (attempts == 2) {
            setGrid(invertedGrid);
        }
    }, [attempts])

    // shuffles the grid layout for every attempt
    const shuffleGrid = () => {
        const shuffled = [...baseGrid].sort(() => Math.random() - 0.5);
        setGrid(shuffled);
        setSelectedIds([]);
    };

    // toggles selected elements
    const toggleSelection = (id: number) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(item => item !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
        setError(false);
    };

    // verifies selected items, resets everything if invalid and reshuffles
    const handleVerify = () => {
        const targetIds = grid.filter(item => item.isTarget).map(item => item.id);
        const isCorrect = selectedIds.length === targetIds.length && 
                          selectedIds.every(id => targetIds.includes(id));

        if (isCorrect) {
            if (attempts !== 2) {
                setAttempts(attempts + 1);
                shuffleGrid();
            } else {
                onSuccess();
            }
        } else {
            setAttempts(0);
            setError(true);
            shuffleGrid();
        }
    };

    return (
        <View style={styles.overlay}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.headerSub}>Select all squares {attempts == 2 ? "without" : "with"}</Text>
                    <Text style={styles.headerMain}>CARS</Text>
                    <Text style={styles.headerSub}>If there are none, click skip</Text>
                </View>

                <View style={styles.grid}>
                    {grid.map((item) => {
                        const isSelected = selectedIds.includes(item.id);
                        return (
                            <TouchableOpacity 
                                key={item.id} 
                                style={[styles.imageContainer, isSelected && styles.imageContainerSelected]}
                                onPress={() => toggleSelection(item.id)}
                                activeOpacity={1}
                            >
                                <View style={[styles.imagePlaceholder, isSelected && styles.imagePlaceholderSelected]}>
                                    <Ionicons 
                                        name={item.icon as any} 
                                        size={42} 
                                        color={isSelected ? "#ffffff" : "#4b5563"} 
                                    />
                                </View>
                                {isSelected && (
                                    <View style={styles.checkmarkBadge}>
                                        <Ionicons name="checkmark-circle" size={24} color="#3b82f6" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {error && <Text style={styles.errorText}>Please try again.</Text>}

                <View style={styles.footer}>
                    <View style={styles.tools}>
                        <TouchableOpacity onPress={shuffleGrid} style={styles.toolIcon}>
                            <Ionicons name="reload" size={26} color="#6b7280" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.toolIcon}>
                            <Ionicons name="headset" size={26} color="#6b7280" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.toolIcon}>
                            <Ionicons name="information-circle" size={26} color="#6b7280" />
                        </TouchableOpacity>
                    </View>
                    
                    <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
                        <Text style={styles.verifyButtonText}>Verify</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default EventSix_Captcha_Obstruction;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: '#f3f4f6',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#d1d5db',
        overflow: 'hidden',
    },
    header: {
        backgroundColor: '#3b82f6',
        padding: 24,
    },
    headerSub: {
        color: '#eff6ff',
        fontSize: 14,
    },
    headerMain: {
        color: '#ffffff',
        fontSize: 28,
        fontWeight: 'bold',
        marginVertical: 4,
        letterSpacing: 2,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 8,
        justifyContent: 'space-between',
    },
    imageContainer: {
        width: '32%',
        aspectRatio: 1,
        marginBottom: '2%',
        position: 'relative',
    },
    imageContainerSelected: {
        transform: [{ scale: 0.92 }],
    },
    imagePlaceholder: {
        flex: 1,
        backgroundColor: '#e5e7eb',
        justifyContent: 'center',
        alignItems: 'center',
    },
    imagePlaceholderSelected: {
        backgroundColor: '#93c5fd',
    },
    checkmarkBadge: {
        position: 'absolute',
        top: -6,
        left: -6,
        backgroundColor: '#ffffff',
        borderRadius: 12,
    },
    errorText: {
        color: '#ef4444',
        fontSize: 14,
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
    },
    tools: {
        flexDirection: 'row',
        gap: 16,
    },
    toolIcon: {
        padding: 4,
    },
    verifyButton: {
        backgroundColor: '#3b82f6',
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 4,
    },
    verifyButtonText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    }
});